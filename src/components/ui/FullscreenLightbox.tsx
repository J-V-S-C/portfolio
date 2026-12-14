'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type FullscreenLightboxProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  counter?: string;
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  closeLabel?: string;
  children: ReactNode;
};

export function FullscreenLightbox({
  open,
  onClose,
  title,
  subtitle,
  counter,
  onPrev,
  onNext,
  prevLabel = 'Previous',
  nextLabel = 'Next',
  closeLabel = 'Close fullscreen',
  children,
}: FullscreenLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft' && onPrev) {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        event.preventDefault();
        onNext();
      }
    };

    // Light-dismiss fallback for browsers without native closedby support (e.g. Safari)
    const handleClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('keydown', handleKeyDown);
    dialog.addEventListener('click', handleClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKeyDown);
      dialog.removeEventListener('click', handleClick);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="m-auto w-[96vw] max-w-[1320px] max-h-[94dvh] border border-hairline bg-paper p-0 text-charcoal rounded-sharp overflow-hidden open:flex open:flex-col"
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-hairline bg-alabaster px-4 py-3 shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {counter && (
              <span className="font-metric text-sm font-medium text-ochre shrink-0">{counter}</span>
            )}
            <h2 id={titleId} className="m-0 text-sm sm:text-base font-semibold text-charcoal truncate">
              {title}
            </h2>
          </div>
          {subtitle && <p className="mt-0.5 mb-0 text-sm text-muted truncate">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onPrev && onNext && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label={prevLabel}
                className="inline-flex h-8 w-8 items-center justify-center border border-hairline bg-paper text-charcoal hover:border-charcoal transition-colors rounded-sharp"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label={nextLabel}
                className="inline-flex h-8 w-8 items-center justify-center border border-hairline bg-paper text-charcoal hover:border-charcoal transition-colors rounded-sharp"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={closeLabel}
            className="inline-flex h-8 w-8 items-center justify-center border border-hairline bg-paper text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-alabaster transition-colors rounded-sharp"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative flex-1 min-h-0 overflow-auto bg-alabaster p-3 sm:p-5 flex items-center justify-center">
        {open ? children : null}
      </div>
    </dialog>
  );
}
