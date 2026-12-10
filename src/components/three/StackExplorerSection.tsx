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
  const tiers: {
    id: StackLayerId;
    code: string;
    label: string;
    y: number;
  }[] = [
    { id: 'frontend', code: '01', label: 'FRONTEND UI', y: 72 },
    { id: 'backend', code: '02', label: 'API & WORKERS', y: 140 },
    { id: 'data-ai', code: '03', label: 'DATA & AI CORE', y: 208 },
    { id: 'cloud', code: '04', label: 'CLOUD & CONTAINERS', y: 276 },
  ];

  return (
    <svg
      viewBox="0 0 440 360"
      role="img"
      aria-label="Interactive software architecture maquette diagram"
      className="h-full w-full block"
    >
      {/* Subtle architectural blueprint baseline */}
      <line x1="90" y1="316" x2="350" y2="316" stroke="#DDD8CE" strokeWidth="1" />
      <line x1="156" y1="74" x2="156" y2="286" stroke="#D2CCC0" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="284" y1="74" x2="284" y2="286" stroke="#D2CCC0" strokeWidth="1" strokeDasharray="3 3" />

      {tiers.map((tier) => {
        const active = tier.id === activeLayer;
        const shiftX = active ? 10 : 0;
        const deckFill = active ? '#163A2E' : '#F4F1EA';
        const deckSide = active ? '#102B22' : '#E6E1D6';
        const stroke = active ? '#163A2E' : '#8E897F';
        const detailFill = active ? '#F7F5F0' : '#FFFFFF';

        return (
          <g
            key={tier.id}
            transform={`translate(${220 + shiftX}, ${tier.y})`}
            onClick={() => onSelect(tier.id)}
            style={{ cursor: 'pointer', transition: 'transform 200ms ease' }}
          >
            {/* Isometric architectural deck */}
            <polygon
              points="0,-24 98,0 0,24 -98,0"
              fill={deckFill}
              stroke={stroke}
              strokeWidth={active ? 1.4 : 1}
            />
            <polygon points="-98,0 0,24 0,32 -98,8" fill={deckSide} stroke={stroke} strokeWidth="0.8" />
            <polygon points="98,0 0,24 0,32 98,8" fill={deckSide} stroke={stroke} strokeWidth="0.8" />

            {/* Domain-specific miniature silhouette */}
            {tier.id === 'frontend' && (
              <>
                <polygon points="-36,-3 18,-16 42,-10 -12,3" fill={detailFill} stroke={stroke} strokeWidth="0.8" />
                <polygon points="-50,4 -20,-3 -4,1 -34,8" fill={detailFill} stroke={stroke} strokeWidth="0.8" />
              </>
            )}
            {tier.id === 'backend' && (
              <>
                <circle cx="0" cy="-2" r="10" fill={detailFill} stroke={stroke} strokeWidth="0.9" />
                <rect x="-46" y="-6" width="20" height="7" fill={detailFill} stroke={stroke} strokeWidth="0.8" />
                <rect x="26" y="-6" width="20" height="7" fill={detailFill} stroke={stroke} strokeWidth="0.8" />
              </>
            )}
            {tier.id === 'data-ai' && (
              <>
                <ellipse cx="-26" cy="-4" rx="13" ry="6" fill={detailFill} stroke={stroke} strokeWidth="0.9" />
                <polygon points="28,-13 39,-2 28,9 17,-2" fill={detailFill} stroke={stroke} strokeWidth="0.9" />
              </>
            )}
            {tier.id === 'cloud' && (
              <>
                <rect x="-44" y="-7" width="18" height="10" fill={detailFill} stroke={stroke} strokeWidth="0.8" />
                <rect x="-9" y="-7" width="18" height="10" fill={detailFill} stroke={stroke} strokeWidth="0.8" />
                <rect x="26" y="-7" width="18" height="10" fill={detailFill} stroke={stroke} strokeWidth="0.8" />
              </>
            )}

            <text
              x="114"
              y="4"
              fill={active ? '#163A2E' : '#59564E'}
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight={active ? 600 : 400}
            >
              {tier.code} {tier.label}
            </text>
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
          {/* Left 5 Columns: Porcelain & Forest Architectural System Maquette */}
          <figure className="m-0 lg:col-span-5">
            <div className="relative h-[340px] sm:h-[370px] lg:h-[400px] w-full overflow-hidden border border-hairline bg-paper rounded-sharp">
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
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3.5 border border-hairline bg-alabaster/90 px-2.5 py-1 font-metric text-[11px] text-forest rounded-sharp"
              >
                {activeSpec.code} · {activeSpec.shortLabel}
              </div>
            </div>
            <figcaption className="mt-2.5 text-xs text-muted">
              {showWebgl ? stackExplorer.hint3d : stackExplorer.hintStatic}
            </figcaption>
          </figure>

          {/* Right 7 Columns: Synchronized Layer Selector & Proof Panel */}
          <div className="lg:col-span-7 space-y-5">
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
