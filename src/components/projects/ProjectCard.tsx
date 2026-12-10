import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/content/portfolio';
import { SystemBlueprint } from '@/components/projects/SystemBlueprint';

export function ProjectCard({
  project,
  screensLabel = 'screens',
  ctaLabel = 'View case study',
}: {
  project: Project;
  screensLabel?: string;
  ctaLabel?: string;
}) {
  const heroShot = project.screenshots[0];
  const screenCount = project.screenshots.length;

  return (
    <article className="group border border-hairline bg-paper rounded-sharp flex flex-col transition-colors hover:border-hairline-active">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${ctaLabel}: ${project.name}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-plinth"
      >
        {heroShot ? (
          <Image
            src={heroShot.src}
            alt={`${project.name} — ${heroShot.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 540px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : project.blueprint ? (
          <SystemBlueprint kind={project.blueprint} />
        ) : null}

        {screenCount > 1 && (
          <span className="absolute bottom-3 right-3 border border-hairline bg-paper px-2.5 py-1 font-metric text-[11px] text-charcoal rounded-sharp">
            {screenCount} {screensLabel}
          </span>
        )}
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-charcoal">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-forest transition-colors"
            >
              {project.name}
            </Link>
          </h3>
          <span className="text-xs text-muted shrink-0">{project.category}</span>
        </div>

        <p className="mt-2.5 text-[15px] leading-relaxed text-muted flex-1">{project.summary}</p>

        <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-muted">{project.tags.slice(0, 4).join(' · ')}</span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-hover transition-colors"
          >
            {ctaLabel}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
