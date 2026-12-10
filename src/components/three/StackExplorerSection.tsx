'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPortfolioContent, type StackLayerId } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';

const StackExplorerCanvas = dynamic(() => import('./StackExplorerCanvas'), {
  ssr: false,
});

function StackFallbackSvg({
  activeLayer,
  onSelect,
}: {
  activeLayer: StackLayerId;
  onSelect: (layer: StackLayerId) => void;
}) {
  const layers: {
    id: StackLayerId;
    label: string;
    y: number;
    w: number;
    topFill: string;
    leftFill: string;
    rightFill: string;
  }[] = [
    { id: 'cloud', label: '04 CLOUD', y: 248, w: 112, topFill: '#2E2D29', leftFill: '#1E1D1A', rightFill: '#252420' },
    { id: 'data-ai', label: '03 DATA & AI', y: 196, w: 100, topFill: '#413F39', leftFill: '#2A2824', rightFill: '#34322D' },
    { id: 'backend', label: '02 BACKEND', y: 144, w: 88, topFill: '#1E4C3D', leftFill: '#123127', rightFill: '#163A2E' },
    { id: 'frontend', label: '01 FRONTEND', y: 94, w: 76, topFill: '#B89E70', leftFill: '#8C744A', rightFill: '#A2875A' },
  ];

  return (
    <svg
      viewBox="0 0 440 360"
      role="img"
      aria-label="Interactive architectural stack diagram"
      className="h-full w-full block"
    >
      <ellipse cx="220" cy="296" rx="116" ry="26" fill="#DDD6C9" />
      {layers.map((layer) => {
        const active = layer.id === activeLayer;
        const shiftX = active ? 16 : 0;
        const h = layer.w * 0.32;
        return (
          <g
            key={layer.id}
            transform={`translate(${220 + shiftX}, ${layer.y})`}
            onClick={() => onSelect(layer.id)}
            style={{ cursor: 'pointer', transition: 'transform 200ms ease' }}
          >
            <polygon
              points={`0,${-h} ${layer.w},0 0,${h} ${-layer.w},0`}
              fill={layer.topFill}
              stroke={active ? '#163A2E' : '#F7F5F0'}
              strokeWidth={active ? 1.8 : 0.6}
            />
            <polygon
              points={`${-layer.w},0 0,${h} 0,${h + 15} ${-layer.w},15`}
              fill={layer.leftFill}
            />
            <polygon
              points={`${layer.w},0 0,${h} 0,${h + 15} ${layer.w},15`}
              fill={layer.rightFill}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function StackExplorerSection() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { stackExplorer } = content.ui;

  const [activeLayer, setActiveLayer] = useState<StackLayerId>('backend');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [canvasMounted, setCanvasMounted] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (gl) {
        setWebglReady(true);
      } else {
        setWebglFailed(true);
      }
    } catch {
      setWebglFailed(true);
    }

    return () => media.removeEventListener('change', update);
  }, []);

  const handleReady = useCallback(() => setCanvasMounted(true), []);
  const handleError = useCallback(() => {
    setWebglFailed(true);
    setCanvasMounted(false);
  }, []);

  const showWebgl = webglReady && !webglFailed && !reducedMotion;
  const activeSpec =
    content.stackLayers.find((layer) => layer.id === activeLayer) ?? content.stackLayers[1];

  const linkedProjects = activeSpec.projectSlugs
    .map((slug) => content.projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section id="stack" tabIndex={-1} className="border-t border-hairline bg-alabaster">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm text-forest font-medium">{stackExplorer.eyebrow}</p>
          <h2 className="font-display mt-2 text-[clamp(2rem,3.2vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.02em] text-charcoal">
            {stackExplorer.heading}
          </h2>
          <p className="mt-3 mb-0 text-base text-muted">{stackExplorer.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: Interactive 3D Daylight Architectural Stack */}
          <figure className="m-0 lg:col-span-5">
            <div className="relative h-[320px] sm:h-[360px] lg:h-[390px] w-full overflow-hidden border border-hairline bg-plinth rounded-sharp">
              {!showWebgl ? (
                <StackFallbackSvg activeLayer={activeLayer} onSelect={setActiveLayer} />
              ) : (
                <>
                  {!canvasMounted && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                      <StackFallbackSvg activeLayer={activeLayer} onSelect={setActiveLayer} />
                    </div>
                  )}
                  <StackExplorerCanvas
                    activeLayer={activeLayer}
                    onSelectLayer={setActiveLayer}
                    onReady={handleReady}
                    onError={handleError}
                  />
                </>
              )}
            </div>
            <figcaption className="mt-2.5 text-xs text-muted">
              {showWebgl ? stackExplorer.hint3d : stackExplorer.hintStatic}
            </figcaption>
          </figure>

          {/* Right 7 Columns: Synchronized Layer Selector & Proof Panel */}
          <div className="lg:col-span-7 space-y-5">
            {/* 4 Clean Selectable Layer Tabs */}
            <div
              role="tablist"
              aria-label={stackExplorer.selectLayerAria}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {content.stackLayers.map((layer) => {
                const isSelected = layer.id === activeLayer;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLayer(layer.id)}
                    className={`text-left border px-3.5 py-3 transition-colors rounded-sharp ${
                      isSelected
                        ? 'border-forest bg-forest text-alabaster'
                        : 'border-hairline bg-paper text-charcoal hover:border-hairline-active'
                    }`}
                  >
                    <span
                      className={`block font-metric text-[11px] ${
                        isSelected ? 'text-alabaster/80' : 'text-forest'
                      }`}
                    >
                      {layer.code}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium leading-snug">
                      {layer.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Detail Plate */}
            <div role="tabpanel" className="border border-hairline bg-paper p-6 sm:p-7 rounded-sharp">
              <div className="flex items-baseline gap-2.5">
                <span className="font-metric text-xs text-forest">{activeSpec.code}</span>
                <h3 className="font-display text-2xl sm:text-[28px] font-medium leading-tight text-charcoal m-0">
                  {activeSpec.title}
                </h3>
              </div>

              <p className="mt-3 mb-0 text-[15px] leading-relaxed text-muted">
                {activeSpec.summary}
              </p>

              {/* Core Technologies */}
              <div className="mt-6 pt-5 border-t border-hairline">
                <span className="block text-xs font-medium text-muted">
                  {stackExplorer.coreTechLabel}
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeSpec.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-hairline bg-alabaster px-2.5 py-1 text-xs font-medium text-charcoal rounded-sharp"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Applied In — Real Project Proof Links */}
              <div className="mt-6 pt-5 border-t border-hairline">
                <span className="block text-xs font-medium text-muted">
                  {stackExplorer.appliedInLabel}
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {linkedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 border border-hairline bg-paper px-3 py-1.5 text-sm font-medium text-forest hover:border-forest transition-colors rounded-sharp"
                    >
                      <span>{project.name}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
