import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/content/portfolio';
import { CaseStudyView } from '@/components/projects/CaseStudyView';

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const ogImage = project.screenshots[0]?.src;
  return {
    title: `${project.name} | João Cortabitart`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${project.category}`,
      description: project.summary,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <CaseStudyView slug={project.slug} />;
}
