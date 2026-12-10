import type { Metadata } from 'next';
import { AboutView } from '@/components/about/AboutView';

export const metadata: Metadata = {
  title: 'About | João Cortabitart',
  description:
    'About João Cortabitart, Full Stack & Backend Software Engineer in Porto Alegre, Brazil.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <AboutView />;
}
