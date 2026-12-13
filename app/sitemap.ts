import type { MetadataRoute } from 'next';
import { getProjects, getSiteSettings } from '@/lib/sanity/queries';
import { languageAlternates, locales, siteUrl } from '@/lib/seo';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, settings] = await Promise.all([getProjects('en'), getSiteSettings('en')]);
  const homeModified = settings?._updatedAt ? new Date(settings._updatedAt) : undefined;
  const entries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: homeModified,
    changeFrequency: 'weekly',
    priority: 1,
    alternates: { languages: languageAlternates() },
  }));
  for (const project of projects) {
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}/projects/${project.slug}`,
        lastModified: project._updatedAt ? new Date(project._updatedAt) : undefined,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: { languages: languageAlternates(`/projects/${project.slug}`) },
      });
    }
  }
  return entries;
}
