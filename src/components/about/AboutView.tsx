'use client';

import Link from 'next/link';
import { getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';
import { EditorialPortrait } from '@/components/ui/EditorialPortrait';
import { ImpactStrip } from '@/components/shared/ImpactStrip';
import { ExperienceShowcase } from '@/components/shared/ExperienceShowcase';

export function AboutView() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { profile, impactMetrics, experienceLedger, certifications } = content;
  const { about, hero, impact } = content.ui;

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
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">{about.introBody}</p>
            <p className="mt-4 text-sm text-muted">{profile.languages}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/#work"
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
            <EditorialPortrait
              alt={hero.portraitAlt}
              sizes="(max-width: 1024px) 100vw, 370px"
              aspectClassName="w-full lg:ml-auto lg:max-w-[370px] aspect-[6/5] lg:aspect-[4/5]"
              objectPositionClassName="object-[center_58%] lg:object-[center_72%]"
            />
          </div>
        </div>

        <ImpactStrip items={impactMetrics} ariaLabel={impact.ariaLabel} className="mt-12" />
      </section>

      <section
        aria-labelledby="about-experience-heading"
        className="border-t border-hairline bg-paper"
      >
        <div className="mx-auto max-w-editorial px-5 sm:px-8 py-16 sm:py-20">
          <h2
            id="about-experience-heading"
            className="font-display text-3xl sm:text-4xl font-medium text-charcoal m-0"
          >
            {about.experienceHeading}
          </h2>

          <div className="mt-9">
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
