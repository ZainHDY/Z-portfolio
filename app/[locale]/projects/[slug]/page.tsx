import type { Metadata } from 'next';
import { getProjectBySlug, getProjects, getSiteSettings, type Locale } from '@/lib/sanity/queries';
import { isLocale, languageAlternates, personId, siteUrl, locales, clean } from '@/lib/seo';
import ProjectShell from '@/components/room/ProjectShell';
import { urlFor } from '@/lib/sanity/image';
import { PortableText } from '@portabletext/react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  try {
    const projects = await getProjects('en');
    return locales.flatMap((locale) => projects.map((p: any) => ({ locale, slug: p.slug })));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'en';
  const project = await getProjectBySlug(params.slug, locale);
  if (!project) return { title: 'Project not found' };
  const url = `${siteUrl}/${locale}/projects/${params.slug}`;
  const description = project.summary || '';
  const ogImage = project.image ? urlFor(project.image).width(1200).height(630).url() : undefined;
  return {
    title: project.title,
    description,
    alternates: { canonical: url, languages: languageAlternates(`/projects/${params.slug}`) },
    openGraph: { title: project.title, description, url, type: 'article', images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined },
    twitter: { card: ogImage ? 'summary_large_image' : 'summary', title: project.title, description, images: ogImage ? [ogImage] : undefined },
  };
}

export default async function LocaleProjectPage({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale: Locale = params.locale;
  const [project, settings] = await Promise.all([getProjectBySlug(params.slug, locale), getSiteSettings(locale)]);
  if (!project) notFound();
  const projectUrl = `${siteUrl}/${locale}/projects/${params.slug}`;
  const isAr = locale === 'ar';
  const graph = clean({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork', '@id': `${projectUrl}#work`, name: project.title, description: project.summary, url: projectUrl,
        image: project.image ? urlFor(project.image).width(1200).height(630).url() : undefined,
        keywords: project.tags?.join(', '), inLanguage: locale, dateModified: project._updatedAt,
        author: { '@id': personId }, creator: { '@id': personId },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: settings?.name || 'Home', item: `${siteUrl}/${locale}` },
          { '@type': 'ListItem', position: 2, name: project.title, item: projectUrl },
        ],
      },
    ],
  });
  return (
    <ProjectShell locale={locale} name={settings?.name || ''} altHref={`/${isAr ? 'en' : 'ar'}/projects/${params.slug}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
      <article className="pj">
        <Link className="pj-back" href={`/${locale}#room-projects`}>{isAr ? '→ العودة إلى الغرفة' : '← Back to the room'}</Link>
        {project.image && <div className="pj-frame"><Image src={urlFor(project.image).width(1200).height(700).url()} alt={project.title || ''} width={1200} height={700} priority /></div>}
        {project.category?.title && <span className="pj-chip">{project.category.title}</span>}
        <h1>{project.title}</h1>
        {project.link && <a className="btn-p" href={project.link} target="_blank" rel="noopener noreferrer">{isAr ? 'زيارة ↗' : 'Visit ↗'}</a>}
        <div className="prose">{project.body ? <PortableText value={project.body} /> : <p>{project.summary}</p>}</div>
      </article>
    </ProjectShell>
  );
}
