import type { Metadata } from 'next';
import { ContactView } from '@/components/contact/ContactView';

const title = 'Contact';
const description =
  'Contact João Cortabitart for Full Stack or Backend Software Engineering roles, or custom web, automation, and applied AI builds.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    title: `${title} | João Cortabitart`,
    description,
    type: 'website',
    images: ['/media/Joao-Cortabitart.jpg'],
  },
  twitter: {
    card: 'summary',
    title: `${title} | João Cortabitart`,
    description,
  },
};

export default function ContactPage() {
  return <ContactView />;
}
