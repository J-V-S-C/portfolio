import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const existing = request.cookies.get('portfolio-locale')?.value;
  if (existing === 'pt' || existing === 'en') {
    return NextResponse.next();
  }

  const country = (
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    ''
  ).toUpperCase();

  const acceptLanguage = (request.headers.get('accept-language') || '').toLowerCase();
  const prefersPortuguese = /^pt\b|,\s*pt\b/.test(acceptLanguage);

  const detected = country === 'BR' || prefersPortuguese ? 'pt' : 'en';

  const response = NextResponse.next();
  response.cookies.set('portfolio-locale', detected, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
  return response;
}

export const config = {
  matcher: [
    '/((?!_next|api|media|resume|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml|.*\\..*).*)',
  ],
};
