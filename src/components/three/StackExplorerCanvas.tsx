'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { StackLayerId } from '@/content/portfolio';

type StackExplorerCanvasProps = {
  activeLayer: StackLayerId;
  onSelectLayer: (layer: StackLayerId) => void;
  onReady?: () => void;
  onError: () => void;
};

type LayerRecord = {
  id: StackLayerId;
  baseY: number;
  group: THREE.Group;
  primaryMats: THREE.MeshStandardMaterial[];
  detailMats: THREE.MeshStandardMaterial[];
  edgeMats: THREE.LineBasicMaterial[];
  aiCrystal?: THREE.Mesh;
};

const LAYER_ORDER: StackLayerId[] = ['frontend', 'backend', 'data-ai', 'cloud'];

const LAYER_Y: Record<StackLayerId, number> = {
  frontend: 1.18,
  backend: 0.4,
  'data-ai': -0.38,
  cloud: -1.16,
};

// Strictly aligned to Quiet Sovereign palette:
// Warm Alabaster (#F7F5F0), Gallery White (#FFFFFF), Hairline Stone (#DDD8CE),
// Charcoal Ink (#161614), Sovereign Deep Forest (#163A2E)
const COLORS = {
  porcelainBase: new THREE.Color(0xf4f1ea),
  porcelainDetail: new THREE.Color(0xe6e1d6),
  hoverBase: new THREE.Color(0xe6eee9),
  hoverDetail: new THREE.Color(0xcfdcd5),
  activeForest: new THREE.Color(0x163a2e),
  activeForestDetail: new THREE.Color(0xf7f5f0),
  edgeIdle: new THREE.Color(0x8e897f),
  edgeHover: new THREE.Color(0x163a2e),
  edgeActive: new THREE.Color(0xdbe5df),
  edgeActiveDetail: new THREE.Color(0x163a2e),
};

function createEdgeLines(
  geometry: THREE.BufferGeometry,
  color: THREE.Color,
  opacity: number,
  thresholdAngle = 22,
): { line: THREE.LineSegments; mat: THREE.LineBasicMaterial } {
  const edges = new THREE.EdgesGeometry(geometry, thresholdAngle);
  const mat = new THREE.LineBasicMaterial({
    color: color.clone(),
    transparent: true,
    opacity,
  });
  const line = new THREE.LineSegments(edges, mat);
  return { line, mat };
}

export default function StackExplorerCanvas({
  activeLayer,
  onSelectLayer,
  onReady,
  onError,
}: StackExplorerCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeLayerRef = useRef<StackLayerId>(activeLayer);
  const onSelectRef = useRef(onSelectLayer);

  useEffect(() => {
    activeLayerRef.current = activeLayer;
  }, [activeLayer]);

  useEffect(() => {
    onSelectRef.current = onSelectLayer;
  }, [onSelectLayer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onError();
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 440;
    const height = container.clientHeight || 390;

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    const applyCameraFraming = (w: number, h: number) => {
      const aspect = w / h;
      const isCompact = aspect < 1.15;
      camera.aspect = aspect;
      camera.position.set(0, isCompact ? 1.88 : 1.78, isCompact ? 8.85 : 8.45);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    applyCameraFraming(width, height);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Bright, crisp gallery studio daylight lighting (zero muddy dark shadows)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xe8e3d8, 1.85);
    const keyLight = new THREE.DirectionalLight(0xfffefb, 1.65);
    keyLight.position.set(4.5, 8.5, 6);
    const fillLight = new THREE.DirectionalLight(0xf3f0e8, 0.95);
    fillLight.position.set(-5.5, 3.5, 4.5);
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.75);
    rimLight.position.set(-2.5, 4, -5.5);
    scene.add(hemi, keyLight, fillLight, rimLight);

    const maquette = new THREE.Group();
    maquette.position.y = 0.2;
    scene.add(maquette);

    // Grounded architectural blueprint coordinate grid underneath the Cloud plinth
    const floorGrid = new THREE.GridHelper(3.8, 10, 0xc8c2b6, 0xe4dfd4);
    floorGrid.position.y = -1.56;
    maquette.add(floorGrid);

    const records: LayerRecord[] = [];
    const pickTargets: THREE.Object3D[] = [];

    const makePrimaryMat = () =>
      new THREE.MeshStandardMaterial({
        color: COLORS.porcelainBase.clone(),
        roughness: 0.72,
        metalness: 0.04,
      });

    const makeDetailMat = () =>
      new THREE.MeshStandardMaterial({
        color: COLORS.porcelainDetail.clone(),
        roughness: 0.62,
        metalness: 0.06,
      });

    const addPart = (
      rec: LayerRecord,
      geometry: THREE.BufferGeometry,
      role: 'primary' | 'detail',
      pos: [number, number, number],
      edgeOpacity = 0.52,
    ): THREE.Mesh => {
      const mat = role === 'primary' ? makePrimaryMat() : makeDetailMat();
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.userData.layerId = rec.id;

      const { line, mat: edgeMat } = createEdgeLines(geometry, COLORS.edgeIdle, edgeOpacity);
      mesh.add(line);

      rec.group.add(mesh);
      if (role === 'primary') rec.primaryMats.push(mat);
      else rec.detailMats.push(mat);
      rec.edgeMats.push(edgeMat);
      return mesh;
    };

    const addHitVolume = (rec: LayerRecord, w: number, h: number, d: number, yOffset = 0.08) => {
      const hitGeo = new THREE.BoxGeometry(w, h, d);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = yOffset;
      hitMesh.userData.layerId = rec.id;
      rec.group.add(hitMesh);
      pickTargets.push(hitMesh);
    };

    // -------------------------------------------------------------------------
    // 01 FRONTEND — Suspended UI Viewport Frame with Raised Architectural Grid
    // -------------------------------------------------------------------------
    {
      const rec: LayerRecord = {
        id: 'frontend',
        baseY: LAYER_Y.frontend,
        group: new THREE.Group(),
        primaryMats: [],
        detailMats: [],
        edgeMats: [],
      };
      // Sleek viewport deck
      addPart(rec, new THREE.BoxGeometry(2.14, 0.07, 1.4), 'primary', [0, 0, 0], 0.58);
      // Top app header bar
      addPart(rec, new THREE.BoxGeometry(1.94, 0.05, 0.16), 'detail', [0, 0.06, -0.52], 0.55);
      // Left navigation rail
      addPart(rec, new THREE.BoxGeometry(0.42, 0.055, 0.96), 'detail', [-0.76, 0.06, 0.12], 0.55);
      // Main hero/content canvas plate
      addPart(rec, new THREE.BoxGeometry(1.4, 0.06, 0.52), 'detail', [0.27, 0.065, -0.1], 0.55);
      // Two lower component cards
      addPart(rec, new THREE.BoxGeometry(0.65, 0.055, 0.34), 'detail', [-0.1, 0.06, 0.43], 0.55);
      addPart(rec, new THREE.BoxGeometry(0.65, 0.055, 0.34), 'detail', [0.64, 0.06, 0.43], 0.55);

      addHitVolume(rec, 2.24, 0.34, 1.5, 0.06);
      rec.group.position.y = rec.baseY;
      maquette.add(rec.group);
      records.push(rec);
    }

    // -------------------------------------------------------------------------
    // 02 BACKEND & APIS — Octagonal API Gateway Core + Parallel Worker Channels
    // -------------------------------------------------------------------------
    {
      const rec: LayerRecord = {
        id: 'backend',
        baseY: LAYER_Y.backend,
        group: new THREE.Group(),
        primaryMats: [],
        detailMats: [],
        edgeMats: [],
      };
      // Architectural chassis base
      addPart(rec, new THREE.BoxGeometry(2.24, 0.065, 1.48), 'primary', [0, 0, 0], 0.58);
      // Central chamfered octagonal API routing hub
      addPart(rec, new THREE.CylinderGeometry(0.36, 0.4, 0.24, 8), 'detail', [0, 0.15, 0], 0.62);
      addPart(rec, new THREE.CylinderGeometry(0.2, 0.2, 0.07, 8), 'primary', [0, 0.3, 0], 0.55);
      // Left & right parallel worker / queue channels (3 on each side)
      const zOffsets = [-0.42, 0, 0.42];
      zOffsets.forEach((z) => {
        addPart(rec, new THREE.BoxGeometry(0.54, 0.12, 0.22), 'detail', [-0.74, 0.095, z], 0.55);
        addPart(rec, new THREE.BoxGeometry(0.54, 0.12, 0.22), 'detail', [0.74, 0.095, z], 0.55);
      });

      addHitVolume(rec, 2.34, 0.44, 1.56, 0.14);
      rec.group.position.y = rec.baseY;
      maquette.add(rec.group);
      records.push(rec);
    }

    // -------------------------------------------------------------------------
    // 03 DATA & APPLIED AI — Relational DB Cylinders + Faceted AI Reasoning Core
    // -------------------------------------------------------------------------
    {
      const rec: LayerRecord = {
        id: 'data-ai',
        baseY: LAYER_Y['data-ai'],
        group: new THREE.Group(),
        primaryMats: [],
        detailMats: [],
        edgeMats: [],
      };
      // Base plate
      addPart(rec, new THREE.BoxGeometry(2.3, 0.065, 1.52), 'primary', [0, 0, 0], 0.58);

      // Left cluster: Primary PostgreSQL stacked storage cylinder (3 crisp discs)
      addPart(rec, new THREE.CylinderGeometry(0.32, 0.32, 0.08, 24), 'detail', [-0.64, 0.08, -0.06], 0.5);
      addPart(rec, new THREE.CylinderGeometry(0.32, 0.32, 0.08, 24), 'detail', [-0.64, 0.18, -0.06], 0.5);
      addPart(rec, new THREE.CylinderGeometry(0.32, 0.32, 0.08, 24), 'detail', [-0.64, 0.28, -0.06], 0.5);

      // Secondary Redis / Cache drum
      addPart(rec, new THREE.CylinderGeometry(0.2, 0.2, 0.17, 20), 'detail', [-0.14, 0.12, 0.36], 0.5);

      // Bridge conduit connecting grounded storage to AI inference core
      addPart(rec, new THREE.BoxGeometry(0.58, 0.04, 0.1), 'detail', [0.02, 0.06, -0.06], 0.5);

      // Right cluster: Faceted AI Reasoning Core (octahedron in minimal plinth ring)
      addPart(rec, new THREE.CylinderGeometry(0.34, 0.38, 0.06, 6), 'detail', [0.62, 0.065, -0.04], 0.55);
      const crystal = addPart(
        rec,
        new THREE.OctahedronGeometry(0.24, 0),
        'detail',
        [0.62, 0.3, -0.04],
        0.72,
      );
      rec.aiCrystal = crystal;

      addHitVolume(rec, 2.4, 0.52, 1.6, 0.18);
      rec.group.position.y = rec.baseY;
      maquette.add(rec.group);
      records.push(rec);
    }

    // -------------------------------------------------------------------------
    // 04 CLOUD & DEVOPS — Modular Container & Edge Delivery Foundation Grid
    // -------------------------------------------------------------------------
    {
      const rec: LayerRecord = {
        id: 'cloud',
        baseY: LAYER_Y.cloud,
        group: new THREE.Group(),
        primaryMats: [],
        detailMats: [],
        edgeMats: [],
      };
      // Grounded architectural foundation plinth
      addPart(rec, new THREE.BoxGeometry(2.44, 0.09, 1.64), 'primary', [0, 0, 0], 0.6);

      // Ordered 3x2 grid of precision container modules (Docker / AWS / OCI / Edge)
      const cols = [-0.74, 0, 0.74];
      const rows = [-0.36, 0.36];
      const heights = [0.22, 0.18, 0.26, 0.18, 0.24, 0.2];
      let hIdx = 0;
      rows.forEach((z) => {
        cols.forEach((x) => {
          const ch = heights[hIdx++ % heights.length];
          addPart(rec, new THREE.BoxGeometry(0.56, ch, 0.52), 'detail', [x, 0.045 + ch / 2, z], 0.56);
        });
      });

      addHitVolume(rec, 2.54, 0.44, 1.72, 0.12);
      rec.group.position.y = rec.baseY;
      maquette.add(rec.group);
      records.push(rec);
    }

    // -------------------------------------------------------------------------
    // Vertical Architectural Signal Conduits & Calm Deep-Forest Data Pulses
    // -------------------------------------------------------------------------
    type SignalPulse = {
      mesh: THREE.Mesh;
      x: number;
      z: number;
      speed: number;
      phase: number;
      direction: 1 | -1;
    };

    const conduitPositions: [number, number][] = [
      [-0.95, -0.58],
      [0.95, -0.58],
      [-0.95, 0.58],
      [0.95, 0.58],
    ];

    const conduitMat = new THREE.LineBasicMaterial({
      color: 0xc2bcb0,
      transparent: true,
      opacity: 0.6,
    });
    const pulseGeo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x163a2e });
    const pulses: SignalPulse[] = [];

    conduitPositions.forEach(([x, z], idx) => {
      const pts = [new THREE.Vector3(x, -1.16, z), new THREE.Vector3(x, 1.18, z)];
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      maquette.add(new THREE.Line(lineGeo, conduitMat));

      const pMesh = new THREE.Mesh(pulseGeo, pulseMat);
      maquette.add(pMesh);
      pulses.push({
        mesh: pMesh,
        x,
        z,
        speed: 0.16 + (idx % 2) * 0.04,
        phase: idx * 0.27,
        direction: idx % 2 === 0 ? 1 : -1,
      });
    });

    // -------------------------------------------------------------------------
    // Pointer Orbit + Raycasting Interaction
    // -------------------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);

    let hoveredId: StackLayerId | null = null;
    let isDragging = false;
    let pointerMoved = 0;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.28;
    let targetRotY = -0.62;
    let currentRotX = 0.28;
    let currentRotY = -0.62;
    let parallaxX = 0;
    let parallaxY = 0;

    const updateHit = (clientX: number, clientY: number): StackLayerId | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(pickTargets, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.layerId as StackLayerId | undefined;
        return id ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerMoved = 0;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        parallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.14;
        parallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.08;
      }

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        pointerMoved = Math.hypot(e.clientX - downX, e.clientY - downY);
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.22, Math.min(0.68, targetRotX + dy * 0.006));
        return;
      }

      hoveredId = updateHit(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hoveredId ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = pointerMoved < 6;
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }

      if (wasClick) {
        const hit = updateHit(e.clientX, e.clientY);
        if (hit) {
          onSelectRef.current(hit);
        }
      }

      hoveredId = updateHit(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hoveredId ? 'pointer' : 'grab';
    };

    const onPointerLeave = () => {
      hoveredId = null;
      parallaxX = 0;
      parallaxY = 0;
      if (!isDragging) {
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onError();
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      applyCameraFraming(w, h);
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      if (!isDragging && !hoveredId) {
        targetRotY += 0.0014;
      }

      const desiredX = targetRotX + parallaxY;
      const desiredY = targetRotY + parallaxX;
      currentRotX += (desiredX - currentRotX) * 0.07;
      currentRotY += (desiredY - currentRotY) * 0.07;

      maquette.rotation.x = currentRotX;
      maquette.rotation.y = currentRotY;

      const selectedId = activeLayerRef.current;
      const selectedIdx = LAYER_ORDER.indexOf(selectedId);

      records.forEach((rec, idx) => {
        const isSelected = rec.id === selectedId;
        const isHovered = rec.id === hoveredId;

        let yShift = Math.sin(elapsed * 0.8 + idx * 0.9) * 0.014;
        if (selectedIdx !== -1) {
          if (idx < selectedIdx) yShift += 0.14;
          else if (idx > selectedIdx) yShift -= 0.14;
        }

        const goalY = rec.baseY + yShift;
        const goalZ = isSelected ? 0.26 : isHovered ? 0.11 : 0;
        const goalScale = isSelected ? 1.035 : isHovered ? 1.015 : 1;

        rec.group.position.y += (goalY - rec.group.position.y) * 0.1;
        rec.group.position.z += (goalZ - rec.group.position.z) * 0.1;
        rec.group.scale.x += (goalScale - rec.group.scale.x) * 0.1;
        rec.group.scale.y += (goalScale - rec.group.scale.y) * 0.1;
        rec.group.scale.z += (goalScale - rec.group.scale.z) * 0.1;

        const targetPrimary = isSelected
          ? COLORS.activeForest
          : isHovered
            ? COLORS.hoverBase
            : COLORS.porcelainBase;
        const targetDetail = isSelected
          ? COLORS.activeForestDetail
          : isHovered
            ? COLORS.hoverDetail
            : COLORS.porcelainDetail;
        const targetEdge = isSelected
          ? COLORS.edgeActive
          : isHovered
            ? COLORS.edgeHover
            : COLORS.edgeIdle;
        const targetEdgeOpacity = isSelected ? 0.88 : isHovered ? 0.78 : 0.48;

        for (const m of rec.primaryMats) {
          m.color.lerp(targetPrimary, 0.12);
        }
        for (const m of rec.detailMats) {
          m.color.lerp(targetDetail, 0.12);
        }
        for (const em of rec.edgeMats) {
          em.color.lerp(targetEdge, 0.12);
          em.opacity += (targetEdgeOpacity - em.opacity) * 0.12;
        }

        if (rec.aiCrystal) {
          rec.aiCrystal.rotation.y = elapsed * 0.55;
          rec.aiCrystal.position.y = 0.3 + Math.sin(elapsed * 1.4) * 0.025;
        }
      });

      // Animate calm vertical data pulses along the 4 conduits
      for (const pulse of pulses) {
        const rawT = (elapsed * pulse.speed + pulse.phase) % 1;
        const t = pulse.direction === 1 ? rawT : 1 - rawT;
        const y = -1.12 + t * 2.26;
        pulse.mesh.position.set(pulse.x, y, pulse.z);
      }

      renderer.render(scene, camera);
    };

    animate();
    onReady?.();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      maquette.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.LineSegments ||
          obj instanceof THREE.Line
        ) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [onError, onReady]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D software architecture maquette. Click a layer or drag to orbit."
      className="h-full w-full touch-none select-none"
    />
  );
}
