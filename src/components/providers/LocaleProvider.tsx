'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Locale } from '@/content/portfolio';

const STORAGE_KEY = 'portfolio-locale';
const COOKIE_NAME = 'portfolio-locale';

const BRAZIL_TIMEZONES = new Set([
  'America/Sao_Paulo',
  'America/Fortaleza',
  'America/Recife',
  'America/Bahia',
  'America/Manaus',
  'America/Belem',
  'America/Cuiaba',
  'America/Porto_Velho',
  'America/Campo_Grande',
  'America/Araguaina',
  'America/Maceio',
  'America/Rio_Branco',
  'America/Santarem',
  'America/Noronha',
  'America/Boa_Vista',
]);

function readCookieLocale(): Locale | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(`${COOKIE_NAME}=`));
  const value = match?.split('=')[1];
  return value === 'pt' || value === 'en' ? value : null;
}

function detectClientLocale(): Locale {
  const cookieLocale = readCookieLocale();
  if (cookieLocale) return cookieLocale;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // Ignore storage access restrictions
  }

  const langs = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || ''];
  if (langs.some((lang) => lang.toLowerCase().startsWith('pt'))) {
    return 'pt';
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && BRAZIL_TIMEZONES.has(tz)) {
      return 'pt';
    }
  } catch {
    // Ignore Intl errors
  }

  return 'en';
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const detected = detectClientLocale();
    setLocaleState(detected);
    document.documentElement.lang = detected === 'pt' ? 'pt-BR' : 'en';
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en';
    document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return ctx;
}
