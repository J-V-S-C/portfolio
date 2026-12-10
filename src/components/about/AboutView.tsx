'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';

export function AboutView() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { profile, experienceLedger } = content;
  const { about, hero } = content.ui;

  return (
    <main>
      <section className="mx-auto max-w-editorial px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted">
              {about.eyebrow} · {profile.location}
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-charcoal">
              {profile.thesis}
            </h1>
            <p className="mt-5 text-[17px] leading-relaxed text-charcoal">{about.introLead}</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{about.introBody}</p>
            <p className="mt-4 text-sm text-muted">{profile.languages}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center bg-forest px-6 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp"
              >
                {about.ctaWork}
              </Link>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center border border-hairline bg-paper px-6 text-sm font-medium text-charcoal hover:border-hairline-active hover:text-forest transition-colors rounded-sharp"
              >
                {about.ctaResume}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto lg:ml-auto lg:mr-0 max-w-[380px] border border-hairline bg-plinth p-3 rounded-sharp">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-paper rounded-sharp">
                <Image
                  src="/media/Joao-Cortabitart.jpg"
                  alt={hero.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="object-cover object-[center_22%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-plinth/60">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 py-16 sm:py-20">
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-charcoal">
            {about.experienceHeading}
          </h2>
          <div className="mt-8 divide-y divide-hairline border-t border-b border-hairline">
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
      </section>
    </main>
  );
}
