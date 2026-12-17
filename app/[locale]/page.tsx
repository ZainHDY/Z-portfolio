import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import { getSiteSettings, getProjects, getExperience, getNotebookPages, type Locale } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/image';
import { isLocale, languageAlternates, personId, websiteId, siteUrl, clean } from '@/lib/seo';
import { blocksToText, buildNotebook, initialsOf, type RoomData } from '@/lib/room';
import { getStrings } from '@/components/room/strings';
import Room from '@/components/room/Room';
import { getChessStats } from '@/lib/chess';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'en';
  const settings = await getSiteSettings(locale);
  const url = `${siteUrl}/${locale}`;
  const title = settings?.name ? `${settings.name} — ${settings.role || 'Portfolio'}` : 'Portfolio';
  const description = settings?.heroLede || settings?.contactBody || 'Portfolio site.';
  const image = settings?.profileImageUrl;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates() },
    openGraph: { title, description, url, type: 'profile', locale: locale === 'ar' ? 'ar_SY' : 'en_US', alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_SY'], images: image ? [{ url: image }] : undefined },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [image] : undefined },
  };
}

export default async function LocaleHomePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale: Locale = params.locale;
  const [settings, projects, experience, notebook] = await Promise.all([
    getSiteSettings(locale), getProjects(locale), getExperience(locale), getNotebookPages(locale),
  ]);
  const chess = await getChessStats(settings?.chessUsername);
  const t = getStrings(locale);
  const isAr = locale === 'ar';
  const tx = isAr
    ? { about: 'نبذة', projects: 'المشاريع', resume: 'الخبرة', contact: 'تواصل', download: 'تحميل السيرة الذاتية ↓', present: 'حالياً', email: 'راسلني ↗', view: 'عرض المشروع ↗' }
    : { about: 'About', projects: 'Selected work', resume: 'Experience', contact: 'Let’s talk', download: 'Download Resume ↓', present: 'Present', email: 'Email me ↗', view: 'View project ↗' };
  const headline = settings?.heroHeadline || (isAr ? 'مرحباً، أنا زين.' : 'Hello, I’m Zain.');
  const name = settings?.name || 'Zain Hamidy';
  const profileUrl = settings?.profileImageUrl || (settings?.profileImage ? urlFor(settings.profileImage).width(600).height(600).fit('crop').url() : undefined);
  const sameAs = [settings?.linkedin, settings?.github, settings?.googleScholar].filter(Boolean);
  const url = `${siteUrl}/${locale}`;

  const room: RoomData = {
    locale,
    name,
    initials: initialsOf(name),
    headline,
    accent: settings?.heroAccent,
    lede: settings?.heroLede || '',
    about: blocksToText(settings?.aboutBio),
    frameImage: settings?.frameImageUrl || profileUrl,
    frameCaption: settings?.frameCaption || '',
    projects: projects.map((p: any) => ({ title: p.title, slug: p.slug, tag: p.tags?.[0] || p.category?.title || '' })),
    experience: experience.map((e: any) => ({ role: e.role, organization: e.organization, startDate: e.startDate, endDate: e.endDate, current: e.current })),
    resumeUrl: settings?.resumeFile?.asset?.url,
    email: settings?.email,
    linkedin: settings?.linkedin,
    github: settings?.github,
    bookmarks: settings?.bookmarks || [],
    posts: settings?.linkedinPosts || [],
    nb: buildNotebook(notebook || [], t.nbTitle, t.nbEmpty),
    chess,
  };

  const graph = clean({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': personId, name, jobTitle: settings?.role, description: settings?.heroLede, url: siteUrl, image: profileUrl, email: settings?.email ? `mailto:${settings.email}` : undefined, sameAs, knowsLanguage: ['ar', 'en'] },
      { '@type': 'WebSite', '@id': websiteId, url: siteUrl, name, inLanguage: ['en', 'ar'], publisher: { '@id': personId } },
      { '@type': 'ProfilePage', '@id': `${url}#profile`, url, name: `${name} — ${settings?.role || 'Portfolio'}`, inLanguage: locale, isPartOf: { '@id': websiteId }, mainEntity: { '@id': personId }, dateModified: settings?._updatedAt },
    ],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
      <div id="home" role="region" aria-label={name}>
        <Room data={room} />
      </div>
      <div className="text-version" dir={isAr ? 'rtl' : 'ltr'} lang={locale}>
        <section id="about" aria-labelledby="tv-about">
          <h2 id="tv-about">{tx.about}</h2>
          {settings?.aboutBio ? <div className="prose"><PortableText value={settings.aboutBio} /></div> : null}
        </section>
        <section id="projects" aria-labelledby="tv-projects">
          <h2 id="tv-projects">{tx.projects}</h2>
          <ul>{projects.map((p: any) => (
            <li key={p.slug}><a href={`/${locale}/projects/${p.slug}`}>{p.title}</a>{p.summary ? <span> — {p.summary}</span> : null}</li>
          ))}</ul>
        </section>
        {experience.length > 0 && (
          <section id="resume" aria-labelledby="tv-resume">
            <h2 id="tv-resume">{tx.resume}</h2>
            <ul>{experience.map((e: any, i: number) => (
              <li key={i}><strong>{e.role}</strong>, {e.organization} ({e.startDate} – {e.current ? tx.present : e.endDate})</li>
            ))}</ul>
            {settings?.resumeFile?.asset && <p><a href={settings.resumeFile.asset.url} target="_blank" rel="noopener">{tx.download}</a></p>}
          </section>
        )}
        <section id="contact" aria-labelledby="tv-contact">
          <h2 id="tv-contact">{tx.contact}</h2>
          <p>
            {settings?.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
            {settings?.linkedin && <> <a href={settings.linkedin} target="_blank" rel="noopener">LinkedIn</a></>}
            {settings?.github && <> <a href={settings.github} target="_blank" rel="noopener">GitHub</a></>}
          </p>
        </section>
      </div>
    </>
  );
}
