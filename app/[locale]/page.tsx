import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import { getSiteSettings, getProjects, getExperience, getNotebookPages, type Locale } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/image';
import { isLocale, languageAlternates, personId, websiteId, siteUrl, clean } from '@/lib/seo';
import { blocksToText, buildNotebook, initialsOf, type RoomData } from '@/lib/room';
import { getStrings } from '@/components/room/strings';
import ProjectCard from '@/components/ProjectCard';
import Shell from '@/components/Shell';
import Room from '@/components/room/Room';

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
      <section id="home" aria-label={name}>
        <Room data={room} />
      </section>
      <Shell locale={locale} settings={settings}>
        <section id="about" className="about-section"><div className="section-kicker"><span>01</span><span>{tx.about}</span></div><div className="about-grid"><h2 className="section-title">{isAr ? 'أصنع روابط بين الأفكار والناس والأنظمة.' : 'I connect ideas, people and systems.'}</h2><div className="prose">{settings?.aboutBio ? <PortableText value={settings.aboutBio} /> : <p>{isAr ? 'أضف نبذتك من استوديو Sanity.' : 'Add your bio in Sanity Studio.'}</p>}</div></div></section>
        <section id="projects" className="work-section"><div className="section-kicker"><span>02</span><span>{tx.projects}</span></div>{projects.length === 0 && <p className="empty-state">{isAr ? 'لا توجد مشاريع بعد.' : 'No projects yet.'}</p>}{projects.length > 0 && <div className="project-grid">{projects.map((p: any, i: number) => <ProjectCard key={p.slug} featured={i === 0} href={`/${locale}/projects/${p.slug}`} tag={p.tags?.[0] || p.category?.title || ''} title={p.title} summary={p.summary} image={p.image ? urlFor(p.image).width(i === 0 ? 1400 : 900).height(i === 0 ? 780 : 600).url() : undefined} viewLabel={tx.view} />)}</div>}</section>
        <section id="resume" className="experience-section"><div className="section-kicker"><span>03</span><span>{tx.resume}</span></div><div className="experience-intro">{settings?.resumeIntro && <div className="prose"><PortableText value={settings.resumeIntro} /></div>}{settings?.resumeFile?.asset && <a className="btn-secondary" href={settings.resumeFile.asset.url} target="_blank" rel="noopener">{tx.download}</a>}</div><div className="experience-list">{experience.map((e: any, i: number) => <div className="experience-item" key={i}><div className="experience-date">{e.startDate} — {e.current ? tx.present : e.endDate}</div><div><h3>{e.role}</h3><div className="experience-org">{e.organization}</div>{e.description && <div className="prose"><PortableText value={e.description} /></div>}</div></div>)}</div></section>
        <section id="contact" className="contact-section"><div className="section-kicker"><span>04</span><span>{tx.contact}</span></div><h2 className="contact-heading">{settings?.contactHeading || (isAr ? 'لنتحدث.' : 'Let’s make something useful.')}</h2><p>{settings?.contactBody}</p><div className="contact-actions">{settings?.email && <a className="contact-link" href={`mailto:${settings.email}`}>{tx.email}</a>}{settings?.linkedin && <a className="social-icon" href={settings.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.5H3V21h3.5V8.5ZM4.75 3A2.05 2.05 0 1 0 4.75 7.1 2.05 2.05 0 0 0 4.75 3ZM21 13.85c0-3.75-2-5.5-4.7-5.5-2.17 0-3.14 1.2-3.68 2.05V8.5H9.12V21h3.5v-7.15c0-1.63.3-3.2 2.32-3.2 1.98 0 2 1.86 2 3.3V21H21v-7.15Z"/></svg></a>}{settings?.github && <a className="social-icon" href={settings.github} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.9.1-.7.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.7 9.7 0 0 1 5.1 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.7-2.3 4.6-4.5 4.8.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z"/></svg></a>}</div></section>
      </Shell>
    </>
  );
}
