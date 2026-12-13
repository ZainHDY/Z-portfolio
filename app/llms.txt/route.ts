import { getProjects, getSiteSettings } from '@/lib/sanity/queries';
import { blocksToText } from '@/lib/room';
import { siteUrl } from '@/lib/seo';

export const revalidate = 3600;

export async function GET() {
  const [enSettings, arSettings, enProjects, arProjects] = await Promise.all([
    getSiteSettings('en'), getSiteSettings('ar'), getProjects('en'), getProjects('ar'),
  ]);

  const lines = [
    '# Zain Hamidy',
    '',
    `> ${enSettings?.role || 'Marketing Specialist'} — personal portfolio of Zain Hamidy.`,
    '',
    '## English',
    '',
    ...(blocksToText(enSettings?.aboutBio) ? [blocksToText(enSettings?.aboutBio), ''] : []),
    ...[enSettings?.linkedin, enSettings?.github].filter(Boolean).map((u: string) => `- ${u}`),
    '',
    `- [Home](${siteUrl}/en): ${enSettings?.heroLede || 'Professional profile, about, projects, experience, resume, and contact information.'}`,
    '',
    '### Projects',
    '',
    ...enProjects.map((project: any) => `- [${project.title}](${siteUrl}/en/projects/${project.slug}): ${project.summary || `${project.title} project by Zain Hamidy.`}`),
    '',
    '## العربية',
    '',
    ...(blocksToText(arSettings?.aboutBio) ? [blocksToText(arSettings?.aboutBio), ''] : []),
    `- [الرئيسية](${siteUrl}/ar): ${arSettings?.heroLede || 'الملف الشخصي والمشاريع والخبرة والسيرة الذاتية ومعلومات التواصل.'}`,
    '',
    '### المشاريع',
    '',
    ...arProjects.map((project: any) => `- [${project.title}](${siteUrl}/ar/projects/${project.slug}): ${project.summary || `مشروع ${project.title} بواسطة Zain Hamidy.`}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
