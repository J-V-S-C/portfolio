'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';

export function Footer() {
  const { locale } = useLocale();
  const content = getPortfolioContent(locale);
  const { footer, nav } = content.ui;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${content.profile.email}`;
    }
  };

  return (
    <footer className="border-t border-hairline bg-alabaster">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg">
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.85rem)] font-medium leading-[1.1] tracking-[-0.02em] text-charcoal">
              {footer.heading}
            </h2>
            <p className="mt-3 mb-0 text-base text-muted">{footer.lead}</p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${content.profile.email}`}
                className="inline-flex items-center gap-2 border border-hairline bg-paper px-4 py-2.5 text-sm font-medium text-charcoal hover:border-hairline-active transition-colors rounded-sharp"
              >
                {content.profile.email}
              </a>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex h-[42px] items-center gap-2 bg-forest px-4 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp"
              >
                {copied ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    {footer.copied}
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    {footer.copyEmail}
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-muted">
              <a
                href={content.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-forest transition-colors"
              >
                LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={content.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-forest transition-colors"
              >
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={content.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-forest transition-colors"
              >
                {footer.downloadResume} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">
            © 2026 {content.profile.name} · {content.profile.location}
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <Link href="/projects" className="hover:text-charcoal transition-colors">
              {nav.work}
            </Link>
            <Link href="/about" className="hover:text-charcoal transition-colors">
              {nav.about}
            </Link>
            <Link href="/contact" className="hover:text-charcoal transition-colors">
              {nav.contact}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
