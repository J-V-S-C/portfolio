'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function NotFound() {
  const { locale } = useLocale();
  const { notFound } = getPortfolioContent(locale).ui;

  return (
    <main>
      <section className="mx-auto max-w-editorial px-5 sm:px-8 py-24">
        <p className="font-metric text-sm text-forest">404</p>
        <h1 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.1] text-charcoal">
          {notFound.heading}
        </h1>
        <p className="mt-3 max-w-md text-base text-muted">{notFound.body}</p>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center gap-2 bg-forest px-6 text-sm font-medium text-alabaster hover:bg-forest-hover transition-colors rounded-sharp"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {notFound.ctaHome}
        </Link>
      </section>
    </main>
  );
}
