'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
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
      <div className="mx-auto max-w-editorial px-4 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg">
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] text-charcoal m-0">
              {footer.heading}
            </h2>
            <p className="mt-2.5 mb-0 text-sm sm:text-base text-muted">{footer.lead}</p>
          </div>

          <div className="flex flex-col items-stretch sm:items-start md:items-end gap-4">
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
              <a
                href={`mailto:${content.profile.email}`}
                className="inline-flex h-[42px] items-center justify-center gap-2 border border-hairline bg-paper px-4 text-sm font-medium text-charcoal hover:border-hairline-active transition-colors rounded-sharp truncate"
              >
                <Mail size={15} className="text-ochre shrink-0" aria-hidden="true" />
                <span className="truncate">{content.profile.email}</span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex h-[42px] items-center justify-center gap-2 bg-charcoal px-4 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp shrink-0"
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

            <div className="flex flex-wrap items-center gap-5 text-sm text-muted">
              <a
                href={content.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors"
              >
                <FaLinkedin size={14} className="text-ochre" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={content.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors"
              >
                <FaGithub size={14} className="text-ochre" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={content.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors"
              >
                <FileText size={14} className="text-ochre" aria-hidden="true" />
                <span>{footer.downloadResume}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-hairline pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">
            © 2026 {content.profile.name} · {content.profile.location}
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <Link href="/#work" className="hover:text-charcoal transition-colors">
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
