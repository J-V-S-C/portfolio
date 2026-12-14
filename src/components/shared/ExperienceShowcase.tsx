'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import type { CredentialItem, ExperienceItem, Locale } from '@/content/portfolio';

export function ExperienceShowcase({
  experienceLedger,
  certifications,
  locale,
}: {
  experienceLedger: ExperienceItem[];
  certifications: CredentialItem[];
  locale: Locale;
}) {
  const workExperience = experienceLedger.slice(0, 3);
  const educationItems = experienceLedger.slice(3);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeWork = workExperience[activeIdx] ?? workExperience[0];

  return (
    <div className="space-y-12">
      {/* 1. Work Experience — Interactive Left-Rail Master-Detail Switcher */}
      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.06em] text-ochre m-0">
          <Briefcase size={15} aria-hidden="true" />
          <span>{locale === 'pt' ? 'Experiência Profissional' : 'Work Experience'}</span>
        </h3>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 border-t border-b border-hairline">
          {/* Left Rail: Role Selector */}
          <div
            role="tablist"
            aria-label={locale === 'pt' ? 'Selecionar experiência' : 'Select work experience'}
            className="lg:col-span-4 flex flex-col divide-y divide-hairline lg:border-r lg:border-hairline"
          >
            {workExperience.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={`${item.organization}-${item.period}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left py-4 px-4 transition-colors border-l-2 ${
                    selected
                      ? 'border-l-ochre bg-alabaster text-charcoal'
                      : 'border-l-transparent bg-transparent text-muted hover:bg-alabaster/60 hover:text-charcoal'
                  }`}
                >
                  <span className="block font-metric text-sm text-muted">{item.period}</span>
                  <span className="mt-0.5 block font-display text-xl leading-snug text-charcoal">
                    {item.organization}
                  </span>
                  <span
                    className={`mt-0.5 block text-sm ${
                      selected ? 'text-ochre font-medium' : 'text-muted'
                    }`}
                  >
                    {item.role}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Surface */}
          {activeWork && (
            <div role="tabpanel" className="lg:col-span-8 py-5 lg:py-7 lg:pl-4 flex flex-col justify-center">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h4 className="font-display text-2xl sm:text-[28px] leading-tight text-charcoal m-0">
                    {activeWork.organization}
                  </h4>
                  <p className="mt-1 mb-0 text-sm sm:text-base font-medium text-ochre">
                    {activeWork.role}
                  </p>
                </div>
                <span className="font-metric text-sm text-muted">{activeWork.period}</span>
              </div>

              <ul className="mt-5 pt-5 border-t border-hairline space-y-3 list-none p-0 m-0">
                {activeWork.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-charcoal/90"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-ochre shrink-0"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* 2. Education & Certifications — Clean Open Architectural Grid (no boxed cards) */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.06em] text-ochre m-0">
            <GraduationCap size={16} aria-hidden="true" />
            <span>{locale === 'pt' ? 'Formação Acadêmica' : 'Education'}</span>
          </h3>
          <div className="mt-4 divide-y divide-hairline border-t border-b border-hairline">
            {educationItems.map((row) => (
              <div key={`${row.organization}-${row.period}`} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="font-display text-xl leading-snug text-charcoal m-0">
                      {row.organization}
                    </h4>
                    <p className="mt-0.5 mb-0 text-sm font-medium text-forest">{row.role}</p>
                  </div>
                  <span className="font-metric text-sm text-muted">{row.period}</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 list-none p-0 m-0">
                  {row.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                      <span
                        className="mt-2 h-1 w-1 rounded-full bg-forest shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.06em] text-ochre m-0">
            <Award size={16} aria-hidden="true" />
            <span>
              {locale === 'pt' ? 'Certificações & Desafios' : 'Certifications & Challenges'}
            </span>
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2 list-none p-0 m-0">
            {certifications.map((cert) => (
              <li key={cert.label} className="inline-flex">
                {cert.href ? (
                  cert.external ? (
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-2 text-sm font-medium text-charcoal hover:border-charcoal hover:text-ochre transition-colors rounded-sharp"
                    >
                      <span>{cert.label}</span>
                      <ArrowUpRight size={14} className="text-ochre shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={cert.href}
                      className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-2 text-sm font-medium text-charcoal hover:border-charcoal hover:text-ochre transition-colors rounded-sharp"
                    >
                      <span>{cert.label}</span>
                      <ArrowRight size={14} className="text-ochre shrink-0" aria-hidden="true" />
                    </Link>
                  )
                ) : (
                  <span className="inline-flex items-center border border-hairline bg-alabaster px-3 py-2 text-sm font-medium text-charcoal rounded-sharp">
                    {cert.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
