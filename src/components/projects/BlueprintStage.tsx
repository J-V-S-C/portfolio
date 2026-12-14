'use client';

import { useState } from 'react';
import { Maximize2, Network } from 'lucide-react';
import type { BlueprintKind } from '@/content/portfolio';
import { SystemBlueprint } from '@/components/projects/SystemBlueprint';
import { FullscreenLightbox } from '@/components/ui/FullscreenLightbox';

export function BlueprintStage({
  kind,
  projectName,
  caption,
  locale = 'en',
}: {
  kind: BlueprintKind;
  projectName: string;
  caption: string;
  locale?: 'en' | 'pt';
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const labels =
    locale === 'pt'
      ? {
          diagram: 'Diagrama de Arquitetura',
          fullscreen: 'Tela cheia',
          hintDiagram: 'Clique no diagrama ou no botão para abrir em tela cheia',
        }
      : {
          diagram: 'Architecture Diagram',
          fullscreen: 'Fullscreen',
          hintDiagram: 'Click the diagram or button to view fullscreen',
        };

  return (
    <>
      <figure className="m-0 border border-hairline bg-paper p-3 sm:p-5 rounded-sharp">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-1.5 text-sm font-medium text-charcoal rounded-sharp">
            <Network size={13} className="text-ochre" aria-hidden="true" />
            <span>{labels.diagram}</span>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-1.5 text-sm font-medium text-charcoal hover:border-charcoal transition-colors rounded-sharp"
          >
            <Maximize2 size={13} className="text-ochre" aria-hidden="true" />
            <span>{labels.fullscreen}</span>
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden border border-hairline bg-alabaster rounded-sharp">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`${labels.fullscreen}: ${projectName}`}
            className="block h-full w-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
          >
            <SystemBlueprint kind={kind} />
          </button>
        </div>

        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          <span>{caption}</span>
          <span className="text-sm text-muted/90">{labels.hintDiagram}</span>
        </figcaption>
      </figure>

      <FullscreenLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={`${projectName} — ${labels.diagram}`}
        subtitle={caption}
      >
        <div className="w-full max-w-[1220px] aspect-[16/9] border border-hairline bg-alabaster rounded-sharp overflow-hidden">
          <SystemBlueprint kind={kind} />
        </div>
      </FullscreenLightbox>
    </>
  );
}
