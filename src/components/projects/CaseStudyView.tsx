'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { getOrderedProjects, getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';
import { ScreenshotGallery } from '@/components/projects/ScreenshotGallery';
import { BlueprintStage } from '@/components/projects/BlueprintStage';

export function CaseStudyView({ slug }: { slug: string }) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const content = getPortfolioContent(locale);
  const ordered = getOrderedProjects(content.projects);
  const project = ordered.find((item) => item.slug === slug) ?? ordered[0];
  const currentIdx = ordered.indexOf(project);
  const next = ordered[(currentIdx + 1) % ordered.length];
  const { caseStudy } = content.ui;

  return (
    <main className="overflow-x-clip">
      <article className="mx-auto max-w-editorial px-4 sm:px-8 pt-8 sm:pt-10 pb-20 min-w-0">
        {/* Clean Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
          <Link href="/#work" className="hover:text-forest transition-colors">
            {caseStudy.breadcrumbWork}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-charcoal">
            {project.name}
          </span>
        </nav>

        {/* Project Header */}
        <header className="mt-8 pb-8 border-b border-hairline">
          <p className="text-sm text-forest font-medium">{project.category}</p>
          <div className="mt-2 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="font-display text-[clamp(2.4rem,4.8vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.025em] text-charcoal">
                {project.name}
              </h1>
              <p className="mt-4 mb-0 text-[17px] leading-relaxed text-muted">{project.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 bg-forest px-4 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp"
                >
                  {caseStudy.liveProduct} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.repository && (
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-10 items-center gap-1.5 px-4 text-sm font-medium transition-colors rounded-sharp ${
                    project.liveUrl
                      ? 'border border-hairline bg-paper text-charcoal hover:border-hairline-active hover:text-forest'
                      : 'bg-forest text-alabaster hover:bg-forest-hover'
                  }`}
                >
                  {caseStudy.viewGithub} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.secondaryRepository && (
                <a
                  href={project.secondaryRepository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 border border-hairline bg-paper px-4 text-sm font-medium text-charcoal hover:border-hairline-active hover:text-forest transition-colors rounded-sharp"
                >
                  {project.secondaryRepository.label} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 pt-6 border-t border-hairline text-sm">
            <div>
              <dt className="text-muted">{caseStudy.role}</dt>
              <dd className="m-0 mt-1 font-medium text-charcoal">{project.role}</dd>
            </div>
            <div>
              <dt className="text-muted">{caseStudy.status}</dt>
              <dd className="m-0 mt-1 font-medium text-charcoal">{project.status}</dd>
            </div>
            <div>
              <dt className="text-muted">{caseStudy.stack}</dt>
              <dd className="m-0 mt-1 font-medium text-charcoal">{project.tags.join(' · ')}</dd>
            </div>
          </dl>
        </header>

        {/* Ranked Screenshot Gallery OR 2D Diagram + Interactive 3D Model Stage */}
        <section aria-label="Product visuals" className="my-12">
          {project.screenshots.length > 0 ? (
            <ScreenshotGallery
              projectName={project.name}
              screenshots={project.screenshots}
              prevLabel={caseStudy.prevScreen}
              nextLabel={caseStudy.nextScreen}
              fullscreenLabel={locale === 'pt' ? 'Tela cheia' : 'Fullscreen'}
            />
          ) : project.blueprint ? (
            <BlueprintStage
              kind={project.blueprint}
              projectName={project.name}
              caption={`${caseStudy.blueprintCaptionPrefix} ${project.name}.`}
              locale={locale}
            />
          ) : null}
        </section>

        {/* Problem & Solution */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2 py-10 border-t border-hairline">
          <div>
            <h2 className="font-display text-3xl font-medium text-charcoal">
              {caseStudy.problemHeading}
            </h2>
            <p className="mt-3 mb-0 text-[15px] leading-relaxed text-muted">{project.problem}</p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium text-charcoal">
              {caseStudy.solutionHeading}
            </h2>
            <p className="mt-3 mb-0 text-[15px] leading-relaxed text-muted">{project.solution}</p>
          </div>
        </section>

        {/* Key Capabilities */}
        <section className="py-10 border-t border-hairline">
          <h2 className="font-display text-3xl font-medium text-charcoal">
            {caseStudy.capabilitiesHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {project.features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="border border-hairline bg-paper p-5 sm:p-6 rounded-sharp min-w-0"
              >
                <span className="font-metric text-sm text-forest">0{idx + 1}</span>
                <h3 className="font-display mt-3 text-2xl font-medium text-charcoal">
                  {feature.title}
                </h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Collapsible Technical Architecture & Decisions */}
        <section className="py-10 border-t border-hairline">
          <details className="group border border-hairline bg-paper rounded-sharp">
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-base font-medium text-charcoal hover:text-forest transition-colors">
              <span>{caseStudy.technicalSummary}</span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className="text-muted transition-transform duration-200 group-open:rotate-180"
              />
            </summary>

            <div className="border-t border-hairline px-6 py-6 space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.technical.map((spec) => (
                  <div key={spec.label}>
                    <h3 className="text-sm font-semibold text-charcoal m-0">{spec.label}</h3>
                    <p className="mt-1.5 mb-0 text-sm leading-relaxed text-muted">{spec.detail}</p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-hairline">
                <h3 className="text-sm font-semibold text-charcoal m-0">
                  {caseStudy.decisionsHeading}
                </h3>
                <ul className="mt-3 mb-0 space-y-2.5 pl-5 text-sm leading-relaxed text-muted list-disc">
                  {project.decisions.map((decision) => (
                    <li key={decision}>{decision}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-hairline">
                <h3 className="text-sm font-semibold text-charcoal m-0">
                  {caseStudy.takeawayHeading}
                </h3>
                <p className="mt-1.5 mb-0 text-sm leading-relaxed text-muted">{project.learning}</p>
              </div>
            </div>
          </details>
        </section>

        {/* Bottom Navigation */}
        <div className="mt-6 flex flex-col gap-5 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-forest transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            {caseStudy.allProjects}
          </Link>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${content.profile.email}`}
              className="text-sm text-muted hover:text-forest transition-colors"
            >
              {caseStudy.discussProject}
            </a>
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-forest-hover transition-colors"
            >
              {caseStudy.nextLabel}: {next.name}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
