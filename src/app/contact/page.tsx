import type { Metadata } from 'next';
import { ContactView } from '@/components/contact/ContactView';

export const metadata: Metadata = {
  title: 'Contact | João Cortabitart',
  description:
    'Contact João Cortabitart about full-stack, backend, and applied AI software engineering opportunities.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <ContactView />;
}
