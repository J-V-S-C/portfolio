'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';

export function ContactView() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { profile } = content;
  const { contact } = content.ui;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <main>
      <section className="mx-auto max-w-editorial px-5 sm:px-8 py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm text-muted">
            {contact.eyebrow} · {profile.location}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.4rem,4.8vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.025em] text-charcoal">
            {contact.heading}
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">{contact.lead}</p>

          <div className="mt-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-between gap-4 border border-hairline bg-paper px-5 py-3.5 text-base font-medium text-charcoal hover:border-hairline-active transition-colors rounded-sharp min-w-0"
              >
                <span className="truncate">{profile.email}</span>
                <ArrowUpRight size={17} className="text-forest shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex h-[52px] items-center justify-center gap-2 bg-forest px-6 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp shrink-0"
              >
                {copied ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    {contact.copied}
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    {contact.copyEmail}
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-6 border-t border-hairline">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-hairline bg-paper px-4 py-3.5 text-sm font-medium text-charcoal hover:border-hairline-active hover:text-forest hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-24px_rgba(20,19,17,0.65)] transition-[border-color,color,transform,box-shadow] duration-300 motion-reduce:hover:translate-y-0 motion-reduce:transition-none rounded-sharp"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-hairline bg-paper px-4 py-3.5 text-sm font-medium text-charcoal hover:border-hairline-active hover:text-forest hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-24px_rgba(20,19,17,0.65)] transition-[border-color,color,transform,box-shadow] duration-300 motion-reduce:hover:translate-y-0 motion-reduce:transition-none rounded-sharp"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-hairline bg-paper px-4 py-3.5 text-sm font-medium text-charcoal hover:border-hairline-active hover:text-forest hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-24px_rgba(20,19,17,0.65)] transition-[border-color,color,transform,box-shadow] duration-300 motion-reduce:hover:translate-y-0 motion-reduce:transition-none rounded-sharp"
              >
                <span>{contact.downloadResume}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
