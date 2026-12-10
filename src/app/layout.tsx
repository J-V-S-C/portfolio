import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Header } from '@/components/layout/header/page';
import { Footer } from '@/components/layout/footer/page';
import { LocaleProvider } from '@/components/providers/LocaleProvider';
import { profile } from '@/content/portfolio';
import { getSiteUrl } from '@/lib/siteUrl';
import './globals.css';

const cormorant = localFont({
  src: './fonts/cormorant-garamond-latin.woff2',
  weight: '300 700',
  style: 'normal',
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'João Cortabitart — Full Stack & Backend Software Engineer',
  description:
    'Portfolio of João Cortabitart, Full Stack & Backend Software Engineer in Porto Alegre, Brazil. Node.js, TypeScript, React, Next.js, PostgreSQL, Python, Docker, AWS, and Applied AI.',
  openGraph: {
    title: 'João Cortabitart — Full Stack & Backend Software Engineer',
    description:
      'Reliable web applications, backend systems, automation, and AI-powered products.',
    type: 'website',
    images: ['/media/screenshots/masterme/01-study-workspace.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    url: getSiteUrl(),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto Alegre',
      addressCountry: 'BR',
    },
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-alabaster text-charcoal font-sans antialiased">
        <LocaleProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Header />
          <div id="main-content">{children}</div>
          <Footer />
        </LocaleProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
