'use client';

import { useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Cloud, Database, Layout, Server } from 'lucide-react';
import { getPortfolioContent, type StackLayerId } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';
import { TechTag } from '@/components/ui/TechTag';

const LAYER_ICONS: Record<StackLayerId, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  'data-ai': Database,
  cloud: Cloud,
};

export function StackSection() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { stackExplorer } = content.ui;

  const [activeLayer, setActiveLayer] = useState<StackLayerId>('backend');

  const activeSpec =
    content.stackLayers.find((layer) => layer.id === activeLayer) ?? content.stackLayers[1];

  const linkedProjects = activeSpec.projectSlugs
    .map((slug) => content.projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const lastIndex = content.stackLayers.length - 1;
    const nextIndex =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? lastIndex
          : event.key === 'ArrowRight' || event.key === 'ArrowDown'
            ? (index + 1) % content.stackLayers.length
            : (index - 1 + content.stackLayers.length) % content.stackLayers.length;
    const nextLayer = content.stackLayers[nextIndex];
    setActiveLayer(nextLayer.id);
    document.getElementById(`stack-tab-${nextLayer.id}`)?.focus();
  };

  return (
    <section
      id="stack"
      tabIndex={-1}
      aria-labelledby="stack-heading"
      className="border-t border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-8 py-14 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.06em] text-ochre m-0">
            {stackExplorer.eyebrow}
          </p>
          <h2
            id="stack-heading"
            className="font-display mt-2 text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.08] text-charcoal m-0"
          >
            {stackExplorer.heading}
          </h2>
          <p className="mt-2.5 mb-0 text-sm sm:text-base text-muted">{stackExplorer.subtitle}</p>
        </div>

        <div className="mt-8 sm:mt-10 space-y-5">
          <div
            role="tablist"
            aria-label={stackExplorer.selectLayerAria}
            className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            {content.stackLayers.map((layer, index) => {
              const isSelected = layer.id === activeLayer;
              const Icon = LAYER_ICONS[layer.id];
              return (
                <button
                  key={layer.id}
                  id={`stack-tab-${layer.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="stack-tabpanel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveLayer(layer.id)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                  className={`text-left border px-3 py-2.5 sm:px-3.5 sm:py-3 transition-colors rounded-sharp min-w-0 ${
                    isSelected
                      ? 'border-charcoal bg-charcoal text-alabaster'
                      : 'border-hairline bg-paper text-charcoal hover:border-hairline-active'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 font-metric text-sm ${
                      isSelected ? 'text-plinth font-medium' : 'text-ochre'
                    }`}
                  >
                    <Icon size={13} aria-hidden="true" />
                    {layer.code}
                  </span>
                  <span className="mt-1 block text-sm font-medium leading-snug truncate">
                    {layer.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="stack-tabpanel"
            role="tabpanel"
            aria-labelledby={`stack-tab-${activeLayer}`}
            className="border border-hairline bg-paper p-5 sm:p-7 rounded-sharp"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-metric text-sm text-ochre font-medium">{activeSpec.code}</span>
              <h3 className="font-display text-2xl sm:text-[28px] leading-tight text-charcoal m-0">
                {activeSpec.title}
              </h3>
            </div>

            <p className="mt-2.5 mb-0 text-sm sm:text-[15px] leading-relaxed text-muted">
              {activeSpec.summary}
            </p>

            <div className="mt-5 pt-5 border-t border-hairline">
              <span className="block text-sm font-medium text-muted">
                {stackExplorer.coreTechLabel}
              </span>
              <ul className="mt-2.5 flex flex-wrap gap-2 list-none p-0 m-0">
                {activeSpec.technologies.map((tech) => (
                  <li key={tech} className="inline-flex">
                    <TechTag name={tech} size="md" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-hairline">
              <span className="block text-sm font-medium text-muted">
                {stackExplorer.appliedInLabel}
              </span>
              <ul className="mt-2.5 flex flex-wrap gap-2.5 list-none p-0 m-0">
                {linkedProjects.map((project) => (
                  <li key={project.slug} className="inline-flex">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 border border-hairline bg-paper px-3 py-1.5 text-sm font-medium text-forest hover:border-forest transition-colors rounded-sharp"
                    >
                      <span>{project.name}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
