'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { ProjectScreenshot } from '@/content/portfolio';
import { FullscreenLightbox } from '@/components/ui/FullscreenLightbox';

export function ScreenshotGallery({
  projectName,
  screenshots,
  prevLabel = 'Previous screenshot',
  nextLabel = 'Next screenshot',
  fullscreenLabel = 'View screenshot fullscreen',
}: {
  projectName: string;
  screenshots: ProjectScreenshot[];
  prevLabel?: string;
  nextLabel?: string;
  fullscreenLabel?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  if (screenshots.length === 0) return null;

  const active = screenshots[activeIndex] ?? screenshots[0];
  const hasMultiple = screenshots.length > 1;
  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(screenshots.length).padStart(2, '0')}`;

  const prev = () => setActiveIndex((i) => (i - 1 + screenshots.length) % screenshots.length);
  const next = () => setActiveIndex((i) => (i + 1) % screenshots.length);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  return (
    <div onKeyDown={onKeyDown} className="space-y-4 min-w-0">
      <figure className="m-0 border border-hairline bg-paper p-2.5 sm:p-5 rounded-sharp overflow-hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-paper rounded-sharp group">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`${fullscreenLabel}: ${active.title}`}
            className="relative block h-full w-full cursor-zoom-in border-0 bg-transparent p-0"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.src}
                initial={reduceMotion ? false : { opacity: 0, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={active.src}
                  alt={`${projectName} — ${active.title}: ${active.caption}`}
                  fill
                  priority={activeIndex === 0}
                  sizes="(max-width: 768px) 100vw, 1060px"
                  className="object-contain bg-paper"
                />
              </motion.div>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={fullscreenLabel}
            title={fullscreenLabel}
            className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center border border-hairline bg-paper/95 text-charcoal opacity-85 transition-opacity hover:opacity-100 hover:border-charcoal rounded-sharp"
          >
            <Maximize2 size={14} aria-hidden="true" />
          </button>
        </div>

        <figcaption className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between min-w-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-metric text-sm text-ochre font-medium shrink-0">
                {counterText}
              </span>
              <span className="text-sm font-semibold text-charcoal break-words">{active.title}</span>
            </div>
            <p className="mt-1 mb-0 text-sm text-muted break-words">{active.caption}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={fullscreenLabel}
              title={fullscreenLabel}
              className="inline-flex h-9 items-center gap-1.5 border border-hairline bg-alabaster px-3 text-sm font-medium text-charcoal hover:border-charcoal transition-colors rounded-sharp"
            >
              <Maximize2 size={13} className="text-ochre" aria-hidden="true" />
              <span className="hidden sm:inline">{fullscreenLabel}</span>
            </button>
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label={prevLabel}
                  className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-paper text-charcoal hover:border-charcoal transition-colors rounded-sharp"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label={nextLabel}
                  className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-paper text-charcoal hover:border-charcoal transition-colors rounded-sharp"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </figcaption>
      </figure>

      {hasMultiple && (
        <div
          role="group"
          aria-label={`${projectName} screens`}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 min-w-0"
        >
          {screenshots.map((shot, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                className={`group min-w-0 w-full overflow-hidden text-left border p-1.5 transition-colors rounded-sharp bg-paper ${
                  isSelected ? 'border-charcoal' : 'border-hairline hover:border-hairline-active'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-alabaster">
                  <Image
                    src={shot.src}
                    alt={shot.title}
                    fill
                    sizes="(max-width: 640px) 45vw, 180px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 px-0.5 min-w-0">
                  <span
                    className={`font-metric text-sm shrink-0 ${
                      isSelected ? 'text-ochre font-medium' : 'text-muted'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-charcoal truncate min-w-0">{shot.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <FullscreenLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={`${projectName} — ${active.title}`}
        subtitle={active.caption}
        counter={counterText}
        onPrev={hasMultiple ? prev : undefined}
        onNext={hasMultiple ? next : undefined}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
      >
        <div className="relative h-[78dvh] w-full max-w-[1240px]">
          <Image
            src={active.src}
            alt={`${projectName} — ${active.title}: ${active.caption}`}
            fill
            sizes="95vw"
            className="object-contain"
          />
        </div>
      </FullscreenLightbox>
    </div>
  );
}
