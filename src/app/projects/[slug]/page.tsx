import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/content/portfolio';
import { getSiteUrl } from '@/lib/siteUrl';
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
  const ogImage = project.screenshots[0]?.src ?? '/media/screenshots/masterme/01-study-workspace.png';
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} | João Cortabitart`,
      description: project.summary,
      type: 'article',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.name} | João Cortabitart`,
      description: project.summary,
      images: [ogImage],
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

  const siteUrl = getSiteUrl();
  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const ogImage = project.screenshots[0]?.src
    ? `${siteUrl}${project.screenshots[0].src}`
    : `${siteUrl}/media/screenshots/masterme/01-study-workspace.png`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.name,
      applicationCategory: project.category,
      description: project.summary,
      url: projectUrl,
      image: ogImage,
      author: {
        '@type': 'Person',
        name: 'João Cortabitart',
        url: siteUrl,
      },
      keywords: project.tags.join(', '),
      ...(project.repository ? { codeRepository: project.repository } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: project.name, item: projectUrl },
      ],
    },
  ];

  return (
    <>
      <CaseStudyView slug={project.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
