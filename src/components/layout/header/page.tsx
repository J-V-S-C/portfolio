'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { getPortfolioContent } from '@/content/portfolio';
import { useLocale } from '@/components/providers/LocaleProvider';

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const content = getPortfolioContent(locale);
  const { nav } = content.ui;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[68px] sm:h-[72px] border-b border-hairline bg-alabaster">
      <div className="mx-auto flex h-full max-w-editorial items-center justify-between gap-3 px-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-[22px] sm:text-[24px] text-charcoal hover:text-ochre transition-colors truncate"
        >
          {content.profile.name}
        </Link>

        {/* Quiet 4-link desktop navigation + subtle EN | PT toggle */}
        <div className="hidden md:flex items-center gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-7 text-sm">
            <Link
              href={pathname === '/' ? '#work' : '/#work'}
              className={`transition-colors ${
                pathname.startsWith('/projects')
                  ? 'text-forest font-medium'
                  : 'text-muted hover:text-charcoal'
              }`}
            >
              {nav.work}
            </Link>
            <Link
              href="/about"
              className={`transition-colors ${
                pathname === '/about'
                  ? 'text-forest font-medium'
                  : 'text-muted hover:text-charcoal'
              }`}
            >
              {nav.about}
            </Link>
            <a
              href={content.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-charcoal transition-colors"
            >
              {nav.resume}
            </a>
            <Link
              href="/contact"
              className={`transition-colors ${
                pathname === '/contact'
                  ? 'text-forest font-medium'
                  : 'text-charcoal font-medium hover:text-forest'
              }`}
            >
              {nav.contact}
            </Link>
          </nav>

          <div
            role="group"
            aria-label={nav.languageLabel}
            className="flex items-center gap-1.5 border-l border-hairline pl-5 font-metric text-sm"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-1 py-0.5 transition-colors ${
                locale === 'en'
                  ? 'text-forest font-medium'
                  : 'text-muted hover:text-charcoal'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-hairline-active">
              |
            </span>
            <button
              type="button"
              onClick={() => setLocale('pt')}
              aria-pressed={locale === 'pt'}
              className={`px-1 py-0.5 transition-colors ${
                locale === 'pt'
                  ? 'text-forest font-medium'
                  : 'text-muted hover:text-charcoal'
              }`}
            >
              PT
            </button>
          </div>
        </div>

        {/* Mobile Controls: Compact EN | PT + Menu Button */}
        <div className="flex md:hidden items-center gap-3">
          <div
            role="group"
            aria-label={nav.languageLabel}
            className="flex items-center gap-1 font-metric text-sm"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-1 py-0.5 ${locale === 'en' ? 'text-forest font-medium' : 'text-muted'}`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-hairline-active">
              |
            </span>
            <button
              type="button"
              onClick={() => setLocale('pt')}
              aria-pressed={locale === 'pt'}
              className={`px-1 py-0.5 ${locale === 'pt' ? 'text-forest font-medium' : 'text-muted'}`}
            >
              PT
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-paper text-charcoal rounded-sharp"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-hairline bg-alabaster px-5 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3 text-base">
            <Link
              href={pathname === '/' ? '#work' : '/#work'}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-charcoal hover:text-forest"
            >
              {nav.work}
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-charcoal hover:text-forest"
            >
              {nav.about}
            </Link>
            <a
              href={content.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-charcoal hover:text-forest"
            >
              {nav.resume} (PDF)
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 font-medium text-forest"
            >
              {nav.contact}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
