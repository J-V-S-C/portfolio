import type { MetadataRoute } from 'next';
import { projects } from '@/content/portfolio';
import { getSiteUrl } from '@/lib/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return ['/', '/projects', '/about', '/contact', ...projects.map(project => `/projects/${project.slug}`)].map(path => ({ url: `${base}${path}`, changeFrequency: 'monthly', priority: path === '/' ? 1 : 0.7 }));
}
