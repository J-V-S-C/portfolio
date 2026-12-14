'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, FolderOpen } from 'lucide-react';
import { getPortfolioContent, projectsUsingTech } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';
import { TechIcon } from '@/components/ui/TechIcon';

/**
 * Tech chip that reveals the projects using that technology.
 * Hover opens it for pointer users; focus opens it for keyboard and touch users.
 * Renders as a static chip when no project claims the technology.
 */
export function TechTag({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' }) {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const projects = projectsUsingTech(content.projects, name);
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => clearCloseTimer, []);

  const chipPadding = size === 'md' ? 'px-2.5 py-1.5' : 'px-2 py-1';
  const staticClassName = `inline-flex items-center gap-1.5 border border-hairline bg-paper ${chipPadding} text-sm font-medium text-charcoal rounded-sharp`;

  if (projects.length === 0) {
    return (
      <span className={staticClassName}>
        <TechIcon name={name} size={14} />
        <span>{name}</span>
      </span>
    );
  }

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          clearCloseTimer();
          setOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          clearCloseTimer();
          closeTimerRef.current = setTimeout(() => setOpen(false), 120);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          clearCloseTimer();
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          clearCloseTimer();
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${name} — ${content.ui.stackExplorer.appliedInLabel}`}
        onFocus={() => {
          clearCloseTimer();
          setOpen(true);
        }}
        onClick={(event) => {
          clearCloseTimer();
          // Keyboard activation toggles; pointer activation keeps the hover/focus preview open.
          setOpen(event.detail === 0 ? !open : true);
        }}
        className={`inline-flex items-center gap-1.5 border bg-alabaster ${chipPadding} text-sm font-medium text-charcoal rounded-sharp transition-colors ${
          open
            ? 'border-charcoal bg-paper'
            : 'border-hairline hover:border-hairline-active'
        }`}
      >
        <TechIcon name={name} size={14} />
        <span>{name}</span>
        <ChevronDown
          size={12}
          aria-hidden="true"
          className={`text-ochre transition-transform duration-200 motion-reduce:transition-none ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* pb-1.5 bridges the gap between chip and panel so pointer movement never drops hover */}
      <span
        id={panelId}
        role="group"
        aria-label={`${content.ui.stackExplorer.appliedInLabel}: ${name}`}
        className={`absolute bottom-full left-0 z-30 pb-1.5 w-56 max-w-[78vw] animate-in fade-in-0 slide-in-from-bottom-1 duration-150 motion-reduce:animate-none ${
          open ? 'block' : 'hidden'
        }`}
      >
        <span className="block border border-hairline bg-paper p-2 shadow-[0_16px_36px_-24px_rgba(20,19,17,0.6)] rounded-sharp">
          <span className="mb-1 flex items-center gap-1.5 px-1 font-metric text-sm font-medium text-muted">
            <FolderOpen size={14} className="text-ochre" aria-hidden="true" />
            {content.ui.stackExplorer.appliedInLabel}
          </span>
          <span className="flex flex-col">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                onClick={() => {
                  clearCloseTimer();
                  setOpen(false);
                }}
                className="flex items-center justify-between gap-2 border-t border-hairline px-1 py-1.5 text-sm font-medium text-charcoal first:border-t-0 hover:text-ochre transition-colors"
              >
                <span className="truncate">{project.name}</span>
                <span aria-hidden="true" className="text-ochre">
                  →
                </span>
              </Link>
            ))}
          </span>
        </span>
      </span>
    </span>
  );
}
