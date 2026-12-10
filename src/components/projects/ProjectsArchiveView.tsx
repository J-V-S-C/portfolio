'use client';

import { getOrderedProjects, getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';
import { ProjectCard } from '@/components/projects/ProjectCard';

export function ProjectsArchiveView() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const ordered = getOrderedProjects(content.projects);
  const { work } = content.ui;

  return (
    <main>
      <section className="mx-auto max-w-editorial px-5 sm:px-8 pt-16 pb-10 border-b border-hairline">
        <p className="text-sm text-muted">{work.archiveEyebrow}</p>
        <h1 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-charcoal">
          {work.archiveHeading}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{work.archiveLead}</p>
      </section>

      <section aria-label={work.archiveHeading} className="mx-auto max-w-editorial px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {ordered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              screensLabel={work.screensLabel}
              ctaLabel={work.viewCaseStudy}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
