'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { StackExplorerSection } from '@/components/three/StackExplorerSection';

export function HomeView() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { profile, ui, impactMetrics, experienceLedger, projects } = content;

  const visualProjects = projects.filter((p) => p.featuredVisual);
  const stripProjects = projects.filter((p) => p.systemStrip);

  return (
    <main>
      {/* Editorial Portrait Hero — 7/5 Asymmetric Split */}
      <section className="mx-auto max-w-editorial px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted">
              {profile.role} · {profile.location}
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.55rem,4.4vw,3.7rem)] font-medium leading-[1.07] tracking-[-0.025em] text-charcoal text-balance">
              {profile.headline}
            </h1>
            <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.65] text-muted">
              {profile.lead}
            </p>

            {/* Quiet Core Stack Line */}
            <p className="mt-5 text-xs sm:text-[13px] tracking-[0.01em] text-forest font-medium">
              {profile.coreStack.join(' · ')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex h-11 items-center gap-2 bg-forest px-6 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp"
              >
                {ui.hero.ctaWork}
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-hairline bg-paper px-6 text-sm font-medium text-charcoal hover:border-hairline-active hover:text-forest transition-colors rounded-sharp"
              >
                {ui.hero.ctaResume}
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Real Editorial Portrait in Warm Stone Mat */}
          <div className="lg:col-span-5">
            <div className="mx-auto lg:ml-auto lg:mr-0 max-w-[380px] border border-hairline bg-plinth p-3 rounded-sharp group">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-paper rounded-sharp">
                <Image
                  src="/media/Joao-Cortabitart.jpg"
                  alt={ui.hero.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="object-cover object-[center_22%] grayscale-[35%] contrast-[1.03] transition-[filter,transform] duration-500 group-hover:grayscale-0 group-hover:scale-[1.015]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Impact Strip (3 Open Columns — No Card Boxes) */}
      <section aria-label={ui.impact.ariaLabel} className="border-y border-hairline bg-alabaster">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 py-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {impactMetrics.map((item) => (
              <div key={item.id}>
                <div className="font-metric text-2xl sm:text-[26px] font-medium tracking-[-0.02em] text-forest">
                  {item.metric}
                </div>
                <p className="mt-1.5 mb-0 text-sm leading-relaxed text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work — Visual-First 2x2 Editorial Grid + Backend/Mobile Strip */}
      <section id="work" tabIndex={-1} className="mx-auto max-w-editorial px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.02em] text-charcoal">
              {ui.work.heading}
            </h2>
            <p className="mt-2 mb-0 text-base text-muted">{ui.work.subtitle}</p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-hover transition-colors shrink-0"
          >
            {ui.work.allProjects}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* 2x2 Screenshot-Backed Visual Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {visualProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              screensLabel={ui.work.screensLabel}
              ctaLabel={ui.work.viewCaseStudy}
            />
          ))}
        </div>

        {/* Clean 2-Column Backend & Mobile Systems Strip */}
        <div className="mt-12 pt-10 border-t border-hairline">
          <h3 className="text-sm font-medium text-muted">{ui.work.backendMobileHeading}</h3>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {stripProjects.map((project) => (
              <article
                key={project.slug}
                className="border border-hairline bg-paper p-6 rounded-sharp flex flex-col justify-between transition-colors hover:border-hairline-active"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-2xl font-medium text-charcoal">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-forest transition-colors"
                      >
                        {project.name}
                      </Link>
                    </h4>
                    <span className="text-xs text-muted shrink-0">{project.category}</span>
                  </div>
                  <p className="mt-2 mb-0 text-[15px] leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-muted">{project.tags.join(' · ')}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-hover transition-colors"
                  >
                    {ui.work.viewArchitecture}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Functional 3D Interactive Stack & Systems Explorer */}
      <StackExplorerSection />

      {/* Experience & Education — Soft Warm Stone Band */}
      <section className="border-y border-hairline bg-plinth/60">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[clamp(2rem,3vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-charcoal">
                {ui.experience.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {ui.experience.philosophy}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-hairline border-t border-b border-hairline">
              {experienceLedger.map((row) => (
                <div
                  key={`${row.organization}-${row.period}`}
                  className="py-5 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-3 font-metric text-xs text-muted pt-1">
                    {row.period}
                  </div>
                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="text-base font-semibold text-charcoal m-0">
                        {row.organization}
                      </h3>
                      <span className="text-sm text-forest">· {row.role}</span>
                    </div>
                    <p className="mt-1.5 mb-0 text-sm leading-relaxed text-muted">{row.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
