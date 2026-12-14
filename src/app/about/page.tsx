import type { Metadata } from 'next';
import { AboutView } from '@/components/about/AboutView';

const title = 'About';
const description =
  'João Cortabitart: Full Stack Software Engineer at GP Gestão RH, FIAP Software Engineering student, and former UFSM Backend Developer.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title: `${title} | João Cortabitart`,
    description,
    type: 'profile',
    images: ['/media/Joao-Cortabitart.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | João Cortabitart`,
    description,
    images: ['/media/Joao-Cortabitart.jpg'],
  },
};

export default function AboutPage() {
  return <AboutView />;
}
