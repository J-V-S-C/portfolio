import type { Metadata } from 'next';
import { ProjectsArchiveView } from '@/components/projects/ProjectsArchiveView';

export const metadata: Metadata = {
  title: 'Work | João Cortabitart',
  description:
    'Selected software engineering projects by João Cortabitart across AI-powered products, backend systems, distributed IoT, and full-stack web apps.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return <ProjectsArchiveView />;
}
