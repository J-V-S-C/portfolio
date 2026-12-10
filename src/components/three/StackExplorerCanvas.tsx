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

type SlabSpec = {
  id: StackLayerId;
  w: number;
  h: number;
  d: number;
  baseY: number;
  color: number;
  activeColor: number;
  edgeColor: number;
  activeEdgeColor: number;
  metalness: number;
  roughness: number;
};

const SLAB_SPECS: SlabSpec[] = [
  {
    id: 'frontend',
    w: 1.72,
    h: 0.28,
    d: 1.32,
    baseY: 0.9,
    color: 0xa68c5e,
    activeColor: 0xc2a572,
    edgeColor: 0xcbb388,
    activeEdgeColor: 0xf7f5f0,
    metalness: 0.52,
    roughness: 0.34,
  },
  {
    id: 'backend',
    w: 1.96,
    h: 0.3,
    d: 1.5,
    baseY: 0.3,
    color: 0x163a2e,
    activeColor: 0x1f5241,
    edgeColor: 0x2c6350,
    activeEdgeColor: 0xd4be95,
    metalness: 0.24,
    roughness: 0.52,
  },
  {
    id: 'data-ai',
    w: 2.18,
    h: 0.3,
    d: 1.66,
    baseY: -0.3,
    color: 0x34322d,
    activeColor: 0x48453e,
    edgeColor: 0x5c574e,
    activeEdgeColor: 0xd4be95,
    metalness: 0.32,
    roughness: 0.46,
  },
  {
    id: 'cloud',
    w: 2.4,
    h: 0.3,
    d: 1.82,
    baseY: -0.9,
    color: 0x22211e,
    activeColor: 0x33312c,
    edgeColor: 0x4b473f,
    activeEdgeColor: 0xd4be95,
    metalness: 0.28,
    roughness: 0.54,
  },
];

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
    const height = container.clientHeight || 380;

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 6.4);
    camera.lookAt(0, -0.04, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Soft natural museum daylight rig
    const hemi = new THREE.HemisphereLight(0xfcfbf8, 0xd8d1c4, 1.7);
    const keyLight = new THREE.DirectionalLight(0xfffdf8, 2.25);
    keyLight.position.set(5, 8, 6);
    const fillLight = new THREE.DirectionalLight(0xeae3d4, 1.2);
    fillLight.position.set(-5, 3, 4);
    const rimLight = new THREE.DirectionalLight(0xd4be95, 1.15);
    rimLight.position.set(-3, 5, -5);
    scene.add(hemi, keyLight, fillLight, rimLight);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // Subtle soft contact shadow plate on the warm stone plinth
    const shadowGeo = new THREE.CircleGeometry(1.65, 48);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0xd0c9bd,
      transparent: true,
      opacity: 0.44,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.45;
    scene.add(shadowDisc);

    // Concealed internal alignment spine (stops safely inside top & bottom slabs)
    const spineGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.66, 16);
    const spineMat = new THREE.MeshStandardMaterial({
      color: 0xa68c5e,
      metalness: 0.65,
      roughness: 0.34,
    });
    const spine = new THREE.Mesh(spineGeo, spineMat);
    sculpture.add(spine);

    type SlabRecord = {
      spec: SlabSpec;
      group: THREE.Group;
      mesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      edgeMat: THREE.LineBasicMaterial;
      baseColor: THREE.Color;
      activeColor: THREE.Color;
      baseEdge: THREE.Color;
      activeEdge: THREE.Color;
    };

    const records: SlabRecord[] = [];
    const pickMeshes: THREE.Mesh[] = [];

    SLAB_SPECS.forEach((spec) => {
      const group = new THREE.Group();
      const geom = new THREE.BoxGeometry(spec.w, spec.h, spec.d);
      const mat = new THREE.MeshStandardMaterial({
        color: spec.color,
        metalness: spec.metalness,
        roughness: spec.roughness,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.userData.layerId = spec.id;
      group.add(mesh);

      const edges = new THREE.EdgesGeometry(geom, 24);
      const edgeMat = new THREE.LineBasicMaterial({
        color: spec.edgeColor,
        transparent: true,
        opacity: 0.65,
      });
      const line = new THREE.LineSegments(edges, edgeMat);
      mesh.add(line);

      group.position.set(0, spec.baseY, 0);
      sculpture.add(group);
      pickMeshes.push(mesh);

      records.push({
        spec,
        group,
        mesh,
        mat,
        edgeMat,
        baseColor: new THREE.Color(spec.color),
        activeColor: new THREE.Color(spec.activeColor),
        baseEdge: new THREE.Color(spec.edgeColor),
        activeEdge: new THREE.Color(spec.activeEdgeColor),
      });
    });

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);

    let hoveredId: StackLayerId | null = null;
    let isDragging = false;
    let pointerMoved = 0;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.27;
    let targetRotY = -0.58;
    let currentRotX = 0.27;
    let currentRotY = -0.58;
    let parallaxX = 0;
    let parallaxY = 0;

    const updateHit = (clientX: number, clientY: number): StackLayerId | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(pickMeshes, false);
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
        parallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.16;
        parallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.1;
      }

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        pointerMoved = Math.hypot(e.clientX - downX, e.clientY - downY);
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.3, Math.min(0.7, targetRotX + dy * 0.006));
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
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      if (!isDragging && !hoveredId) {
        targetRotY += 0.0016;
      }

      const desiredX = targetRotX + parallaxY;
      const desiredY = targetRotY + parallaxX;
      currentRotX += (desiredX - currentRotX) * 0.07;
      currentRotY += (desiredY - currentRotY) * 0.07;

      sculpture.rotation.x = currentRotX;
      sculpture.rotation.y = currentRotY;

      const selectedId = activeLayerRef.current;
      const selectedIdx = SLAB_SPECS.findIndex((s) => s.id === selectedId);

      records.forEach((rec, idx) => {
        const isSelected = rec.spec.id === selectedId;
        const isHovered = rec.spec.id === hoveredId;

        // Subtle spatial separation around selected layer
        let yOffset = Math.sin(elapsed * 0.85 + idx * 0.7) * 0.018;
        if (selectedIdx !== -1) {
          if (idx < selectedIdx) yOffset += 0.14;
          else if (idx > selectedIdx) yOffset -= 0.14;
        }

        const goalY = rec.spec.baseY + yOffset;
        const goalZ = isSelected ? 0.34 : isHovered ? 0.14 : 0;
        const goalScale = isSelected ? 1.04 : isHovered ? 1.018 : 1;

        rec.group.position.y += (goalY - rec.group.position.y) * 0.1;
        rec.group.position.z += (goalZ - rec.group.position.z) * 0.1;
        rec.group.scale.x += (goalScale - rec.group.scale.x) * 0.1;
        rec.group.scale.y += (goalScale - rec.group.scale.y) * 0.1;
        rec.group.scale.z += (goalScale - rec.group.scale.z) * 0.1;

        rec.mat.color.lerp(isSelected || isHovered ? rec.activeColor : rec.baseColor, 0.12);
        rec.edgeMat.color.lerp(isSelected ? rec.activeEdge : rec.baseEdge, 0.12);
        rec.edgeMat.opacity += ((isSelected ? 0.95 : isHovered ? 0.8 : 0.45) - rec.edgeMat.opacity) * 0.12;
      });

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
      sculpture.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      shadowGeo.dispose();
      shadowMat.dispose();
      renderer.dispose();
    };
  }, [onError, onReady]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D architecture stack. Click a layer or drag to orbit."
      className="h-full w-full touch-none select-none"
    />
  );
}
