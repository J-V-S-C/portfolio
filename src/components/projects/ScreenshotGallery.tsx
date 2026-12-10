'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectScreenshot } from '@/content/portfolio';

export function ScreenshotGallery({
  projectName,
  screenshots,
  prevLabel = 'Previous screenshot',
  nextLabel = 'Next screenshot',
}: {
  projectName: string;
  screenshots: ProjectScreenshot[];
  prevLabel?: string;
  nextLabel?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (screenshots.length === 0) return null;

  const active = screenshots[activeIndex] ?? screenshots[0];
  const hasMultiple = screenshots.length > 1;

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
    <div onKeyDown={onKeyDown} className="space-y-4">
      <figure className="m-0 border border-hairline bg-plinth p-3 sm:p-5 rounded-sharp">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-paper rounded-sharp">
          <Image
            src={active.src}
            alt={`${projectName} — ${active.title}: ${active.caption}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 768px) 100vw, 1060px"
            className="object-contain bg-paper"
          />
        </div>

        <figcaption className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-metric text-xs text-forest">
                {String(activeIndex + 1).padStart(2, '0')} / {String(screenshots.length).padStart(2, '0')}
              </span>
              <span className="text-sm font-semibold text-charcoal">{active.title}</span>
            </div>
            <p className="mt-1 mb-0 text-sm text-muted">{active.caption}</p>
          </div>

          {hasMultiple && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prev}
                aria-label={prevLabel}
                className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-paper text-charcoal hover:border-hairline-active hover:text-forest transition-colors rounded-sharp"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={nextLabel}
                className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-paper text-charcoal hover:border-hairline-active hover:text-forest transition-colors rounded-sharp"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </figcaption>
      </figure>

      {hasMultiple && (
        <div
          role="group"
          aria-label={`${projectName} screens`}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5"
        >
          {screenshots.map((shot, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                className={`group text-left border p-1.5 transition-colors rounded-sharp bg-paper ${
                  isSelected ? 'border-forest' : 'border-hairline hover:border-hairline-active'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-plinth">
                  <Image
                    src={shot.src}
                    alt={shot.title}
                    fill
                    sizes="180px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 px-0.5">
                  <span
                    className={`font-metric text-[11px] ${
                      isSelected ? 'text-forest font-medium' : 'text-muted'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] text-charcoal truncate">{shot.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
