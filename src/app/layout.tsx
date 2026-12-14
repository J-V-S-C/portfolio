import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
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
  title: {
    default: 'João Cortabitart - Software Engineer',
    template: '%s | João Cortabitart',
  },
  description:
    'Full Stack Software Engineer in Brazil building web apps, non-blocking backends, and grounded AI systems with Node.js, TypeScript, React, Next.js, and Docker.',
  keywords: [
    'João Cortabitart',
    'Full Stack Software Engineer',
    'Backend Developer',
    'Python',
    'Node.js',
    'TypeScript',
    'React',
    'Next.js',
    'PostgreSQL',
    'UI/UX',
    'CI/CD',
    'Docker',
    'Vitest',
    'Multi-tenant',
    'SQL Optimization',
    'People Analytics',
    'HR Tech',
    'LLM Tool Calling',
    'RAG',
    'Porto Alegre',
  ],
  authors: [{ name: 'João Cortabitart', url: getSiteUrl() }],
  creator: 'João Cortabitart',
  openGraph: {
    title: 'João Cortabitart - Software Engineer',
    description:
      'Full Stack Engineer shipping web apps, non-blocking backends, and grounded AI systems with measurable results.',
    siteName: 'João Cortabitart',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/media/screenshots/masterme/01-study-workspace.png',
        width: 1280,
        height: 800,
        alt: 'MasterMe workspace built by João Cortabitart',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'João Cortabitart - Software Engineer',
    description:
      'Full Stack Engineer shipping web apps, non-blocking backends, and grounded AI systems.',
    images: ['/media/screenshots/masterme/01-study-workspace.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  verification: {
    google: '-TpiRY4hJX1ghoSYGNXKN1MBVhN-RR5gG0ndlfpyhOI',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteUrl = getSiteUrl();
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: 'Full Stack Software Engineer',
      description:
        'Full Stack Engineer specializing in Node.js, TypeScript, React, Next.js, PostgreSQL, Python, Docker, and grounded Applied AI.',
      email: profile.email,
      url: siteUrl,
      image: `${siteUrl}/media/Joao-Cortabitart.jpg`,
      worksFor: {
        '@type': 'Organization',
        name: 'GP Gestão RH',
      },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'FIAP' },
        { '@type': 'CollegeOrUniversity', name: 'UFSM' },
      ],
      knowsAbout: [
        'Python',
        'Node.js',
        'TypeScript',
        'React',
        'Next.js',
        'PostgreSQL',
        'UI/UX',
        'CI/CD',
        'Docker',
        'Vitest',
        'SQL Optimization',
        'Multi-tenant Architecture',
        'LLM Tool Calling & RAG',
        'System Architecture',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Porto Alegre',
        addressRegion: 'RS',
        addressCountry: 'BR',
      },
      sameAs: [profile.github, profile.linkedin],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'João Cortabitart',
      url: siteUrl,
    },
  ];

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
          <div id="main-content" tabIndex={-1}>{children}</div>
          <Footer />
        </LocaleProvider>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
