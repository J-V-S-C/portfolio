'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FileText,
  Images,
  Layers,
  MapPin,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { getPortfolioContent, type MethodPillar } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';
import { StackSection } from '@/components/home/StackSection';
import { SystemBlueprint } from '@/components/projects/SystemBlueprint';
import { EditorialPortrait } from '@/components/ui/EditorialPortrait';
import { TechTag } from '@/components/ui/TechTag';
import { ImpactStrip } from '@/components/shared/ImpactStrip';
import { ExperienceShowcase } from '@/components/shared/ExperienceShowcase';

const METHOD_ICONS: Record<MethodPillar['id'], typeof Compass> = {
  framing: Compass,
  spec: Layers,
  ai: Sparkles,
  gates: ShieldCheck,
};

export function HomeView() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { profile, ui, impactMetrics, experienceLedger, certifications, projects } = content;
  const reduceMotion = useReducedMotion();

  const visualProjects = projects.filter((p) => p.featuredVisual);
  const stripProjects = projects.filter((p) => p.systemStrip);

  const validatedProofSlugs = ['masterme', 'commerce-copilot', 'clinical-simulator'] as const;
  const validatedProofs = validatedProofSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="overflow-x-clip bg-alabaster text-charcoal">
      {/* EDITORIAL HERO — Prominent natural portrait on all screens, sharp differentiator copy */}
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-editorial px-4 sm:px-8 pt-7 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-12 md:items-center">
            <div className="md:col-span-7 min-w-0">
              {/* Role + Location */}
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-muted m-0">
                <span className="text-ochre">{profile.role}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={13} className="text-ochre shrink-0" aria-hidden="true" />
                  {profile.location}
                </span>
              </p>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-display mt-3.5 text-[clamp(2.15rem,6vw,3.95rem)] leading-[1.04] text-charcoal text-balance m-0"
              >
                {profile.headline}
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 max-w-[56ch] text-[15px] sm:text-[17px] leading-[1.6] text-muted"
              >
                {profile.lead}
              </motion.p>

              {/* Compact Full-Width Portrait on Mobile (< md) — desaturated at rest, vivid + zoom on hover/click + fullscreen */}
              <div className="mt-5 md:hidden">
                <EditorialPortrait
                  alt={ui.hero.portraitAlt}
                  sizes="(max-width: 767px) 100vw, 380px"
                  aspectClassName="w-full aspect-[6/5]"
                  objectPositionClassName="object-[center_58%]"
                />
              </div>

              {/* CTAs */}
              <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  href="#work"
                  className="inline-flex h-11 items-center justify-center gap-2 bg-charcoal px-6 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp"
                >
                  <span>{ui.hero.ctaWork}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-hairline-active bg-paper px-5 text-sm font-medium text-charcoal hover:border-charcoal transition-colors rounded-sharp"
                >
                  <FileText size={15} className="text-ochre" aria-hidden="true" />
                  <span>{ui.hero.ctaResume}</span>
                  <ArrowUpRight size={14} className="text-muted" aria-hidden="true" />
                </a>
              </div>

              {/* Core Stack with Real Brand Icons — interactive chips reveal matching projects */}
              <ul className="mt-6 sm:mt-7 flex flex-wrap gap-1.5 sm:gap-2 list-none p-0 m-0">
                {profile.coreStack.map((tech) => (
                  <li key={tech} className="inline-flex">
                    <TechTag name={tech} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Tablet & Desktop Clean Natural Portrait (md+ side-by-side) */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:block md:col-span-5"
            >
              <EditorialPortrait
                alt={ui.hero.portraitAlt}
                sizes="(max-width: 1024px) 40vw, 380px"
                aspectClassName="ml-auto max-w-[380px] aspect-[4/5] w-full"
                objectPositionClassName="object-[center_72%]"
              />
            </motion.div>
          </div>

          {/* Unified Editorial Hairline Metric Strip (no boxed cards) */}
          <ImpactStrip
            items={impactMetrics}
            ariaLabel={ui.impact.ariaLabel}
            className="mt-10 sm:mt-12"
          />
        </div>
      </section>

      {/* VISUAL-FIRST SELECTED WORK — MasterMe & Commerce Copilot Leading Flagships */}
      <section
        id="work"
        tabIndex={-1}
        aria-labelledby="work-heading"
        className="mx-auto max-w-editorial px-4 sm:px-8 py-14 sm:py-20"
      >
        <div>
          <h2
            id="work-heading"
            className="font-display text-[clamp(2rem,4vw,2.9rem)] leading-[1.08] text-charcoal m-0"
          >
            {ui.work.heading}
          </h2>
          <p className="mt-2 mb-0 text-sm sm:text-base text-muted">{ui.work.subtitle}</p>
        </div>

        {/* Hero Flagship Spotlight (MasterMe) */}
        {visualProjects[0] && (() => {
          const flagship = visualProjects[0];
          const flagshipShot = flagship.screenshots[0];
          return (
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="group mt-8 grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-paper rounded-sharp overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-hairline-active hover:shadow-[0_32px_64px_-42px_rgba(20,19,17,0.65)]"
            >
              <Link
                href={`/projects/${flagship.slug}`}
                className="relative block lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] w-full overflow-hidden border-b lg:border-b-0 lg:border-r border-hairline bg-alabaster"
              >
                {flagshipShot && (
                  <>
                    <Image
                      src={flagshipShot.src}
                      alt={`${flagship.name} - ${flagshipShot.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 660px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    {flagship.screenshots.length > 1 && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-hairline bg-paper/95 px-2.5 py-1 font-metric text-sm text-charcoal rounded-sharp">
                        <Images size={14} className="text-ochre" aria-hidden="true" />
                        {flagship.screenshots.length} {ui.work.screensLabel}
                      </span>
                    )}
                  </>
                )}
              </Link>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between min-w-0">
                <div>
                  <span className="block text-sm font-semibold uppercase tracking-[0.06em] text-ochre">
                    {flagship.category}
                  </span>

                  <h3 className="font-display mt-2 text-3xl sm:text-[38px] leading-[1.06] text-charcoal m-0">
                    <Link
                      href={`/projects/${flagship.slug}`}
                      className="hover:text-ochre transition-colors"
                    >
                      {flagship.name}
                    </Link>
                  </h3>

                  <p className="mt-3.5 mb-0 text-sm sm:text-[15px] leading-relaxed text-muted">
                    {flagship.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5 list-none p-0 m-0">
                    {flagship.tags.slice(0, 5).map((tag) => (
                      <li key={tag} className="inline-flex">
                        <TechTag name={tag} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-hairline flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${flagship.slug}`}
                    className="inline-flex h-10 items-center gap-2 bg-charcoal px-5 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp"
                  >
                    <span>{ui.work.viewCaseStudy}</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                  {flagship.liveUrl && (
                    <a
                      href={flagship.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/live inline-flex h-10 items-center gap-1.5 border border-hairline bg-alabaster px-4 text-sm font-medium text-charcoal hover:border-charcoal transition-colors rounded-sharp"
                    >
                      <span>{ui.caseStudy.liveProduct}</span>
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="text-ochre transition-transform duration-300 group-hover/live:translate-x-0.5 motion-reduce:transition-none"
                      />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })()}

        {/* 3-Column Supporting Flagship Gallery */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visualProjects.slice(1).map((project, idx) => {
            const leadShot = project.screenshots[0];
            return (
              <motion.article
                key={project.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between border border-hairline bg-paper rounded-sharp transition-[border-color,box-shadow] duration-300 hover:border-hairline-active hover:shadow-[0_24px_44px_-32px_rgba(20,19,17,0.7)] motion-reduce:transition-none min-w-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-ochre opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10"
                />
                <div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-alabaster"
                  >
                    {leadShot ? (
                      <>
                        <Image
                          src={leadShot.src}
                          alt={`${project.name} - ${leadShot.title}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 360px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        {project.screenshots.length > 1 && (
                          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border border-hairline bg-paper/95 px-2 py-0.5 font-metric text-sm text-charcoal rounded-sharp">
                            <Images size={13} className="text-ochre" aria-hidden="true" />
                            {project.screenshots.length} {ui.work.screensLabel}
                          </span>
                        )}
                      </>
                    ) : project.blueprint ? (
                      <SystemBlueprint kind={project.blueprint} />
                    ) : null}
                  </Link>

                  <div className="p-5">
                    <span className="block text-sm font-medium text-ochre">{project.category}</span>

                    <h3 className="font-display mt-1.5 text-2xl leading-tight text-charcoal m-0">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-ochre transition-colors"
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="mt-2 mb-0 text-sm leading-relaxed text-muted">{project.summary}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3.5 border-t border-hairline flex flex-col gap-3">
                  <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
                    {project.tags.slice(0, 3).map((tag) => (
                      <li key={tag} className="inline-flex">
                        <TechTag name={tag} />
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-ochre transition-colors"
                    >
                      <span>{ui.work.viewCaseStudy}</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/live inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-charcoal transition-colors"
                      >
                        <span>{ui.caseStudy.liveProduct}</span>
                        <ArrowUpRight
                          size={13}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover/live:translate-x-0.5 motion-reduce:transition-none"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Open 2-Column Backend & Mobile Systems Strip (hairline split, no extra boxed cards) */}
        <div className="mt-12 pt-8 border-t border-hairline">
          <h3 className="text-sm font-semibold uppercase tracking-[0.06em] text-ochre m-0">
            {ui.work.backendMobileHeading}
          </h3>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-hairline border-y border-hairline">
            {stripProjects.map((project) => {
              const Icon = project.slug === 'ctgrana' ? Smartphone : Server;
              return (
                <article
                  key={project.slug}
                  className="group py-6 md:px-6 first:pt-6 md:first:pl-0 md:last:pr-0 flex flex-col justify-between min-w-0"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <Icon size={18} className="text-ochre shrink-0 mt-1" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="block text-sm font-medium text-muted">
                          {project.category}
                        </span>
                        <h4 className="font-display text-2xl text-charcoal m-0 leading-snug">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="hover:text-ochre transition-colors"
                          >
                            {project.name}
                          </Link>
                        </h4>
                      </div>
                    </div>
                    <p className="mt-3 mb-0 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 flex flex-wrap items-center justify-between gap-3">
                    <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
                      {project.tags.map((tag) => (
                        <li key={tag} className="inline-flex">
                          <TechTag name={tag} />
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-ochre transition-colors shrink-0"
                    >
                      {ui.work.viewArchitecture}
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* IN THE AI ERA — Clean Icon-Left 2x2 Scannable Grid */}
      <section aria-labelledby="method-heading" className="border-t border-hairline bg-paper">
        <div className="mx-auto max-w-editorial px-4 sm:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.06em] text-ochre m-0">
              {ui.method.eyebrow}
            </p>
            <h2
              id="method-heading"
              className="font-display mt-2 text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.08] text-charcoal m-0"
            >
              {ui.method.heading}
            </h2>
            <p className="mt-2.5 mb-0 text-sm sm:text-base text-muted">{ui.method.subtitle}</p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 list-none p-0 m-0">
            {ui.method.pillars.map((pillar, idx) => {
              const Icon = METHOD_ICONS[pillar.id];
              return (
                <li
                  key={pillar.id}
                  className="flex items-start gap-4 border border-hairline bg-alabaster p-5 sm:p-6 rounded-sharp transition-colors hover:border-hairline-active"
                >
                  <div className="flex flex-col items-center gap-1.5 shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center border border-hairline bg-paper text-ochre rounded-sharp">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <span className="font-metric text-sm text-muted">0{idx + 1}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl sm:text-[22px] leading-snug text-charcoal m-0">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 mb-0 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 pt-5 border-t border-hairline flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted mr-1">
              <CheckCircle2 size={14} className="text-ochre shrink-0" aria-hidden="true" />
              {ui.method.validatedLabel}:
            </span>
            {validatedProofs.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-1 text-sm font-medium text-charcoal hover:border-charcoal transition-colors rounded-sharp"
              >
                <span>{project.name}</span>
                <ArrowRight size={13} className="text-ochre" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stack Layers & Proof Panel */}
      <StackSection />

      {/* EXPERIENCE, EDUCATION & CERTIFICATIONS — Clearly Separated Sections */}
      <section aria-labelledby="experience-heading" className="border-y border-hairline bg-paper">
        <div className="mx-auto max-w-editorial px-4 sm:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.08] text-charcoal m-0"
            >
              {ui.experience.heading}
            </h2>
            <p className="mt-2.5 mb-0 text-sm sm:text-base text-muted">
              {ui.experience.philosophy}
            </p>
          </div>

          <div className="mt-10">
            <ExperienceShowcase
              experienceLedger={experienceLedger}
              certifications={certifications}
              locale={locale}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
