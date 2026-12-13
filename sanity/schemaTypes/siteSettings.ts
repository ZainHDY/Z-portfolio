import { defineType, defineField } from 'sanity';

const localizedString = (name: string, title: string) =>
  defineField({ name, title, type: 'localizedText' });

const localizedText = (name: string, title: string, rows = 3) =>
  defineField({ name, title, type: 'object', fields: [
    { name: 'en', title: 'English', type: 'text', rows },
    { name: 'ar', title: 'Arabic', type: 'text', rows },
  ] });

export default defineType({
  name: 'siteSettings', title: 'Site Settings', type: 'document',
  fields: [
    localizedString('name', 'Your Name'),
    localizedString('role', 'Tagline / Role'),
    localizedString('heroHeadline', 'Hero Headline'),
    localizedString('heroAccent', 'Hero Accent Word'),
    localizedText('heroLede', 'Hero Subtext'),
    defineField({ name: 'aboutBio', title: 'About / Bio', type: 'object', fields: [
      { name: 'en', title: 'English', type: 'array', of: [{ type: 'block' }] },
      { name: 'ar', title: 'Arabic', type: 'array', of: [{ type: 'block' }] },
    ] }),
    localizedText('resumeIntro', 'Resume Intro (optional)', 2),
    defineField({ name: 'resumeFile', title: 'Resume PDF (optional)', type: 'file', options: { accept: '.pdf' } }),
    defineField({ name: 'profileImage', title: 'Profile Photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'brandMark', title: 'Brand Mark / Favicon (ZH)', type: 'image', options: { hotspot: true }, description: 'Upload your ZH star mark. This can replace the favicon/brand mark later without changing code.' }),
    defineField({ name: 'email', title: 'Contact Email', type: 'string' }),
    defineField({ name: 'linkedin', title: 'LinkedIn URL', type: 'url' }),
    defineField({ name: 'github', title: 'GitHub URL (optional)', type: 'url' }),
    defineField({ name: 'googleScholar', title: 'Google Scholar URL (optional)', type: 'url' }),
    localizedString('contactHeading', 'Contact Heading'),
    localizedText('contactBody', 'Contact Body', 2),
    localizedString('footerWink', 'Footer Tagline (optional)'),
    defineField({ name: 'chessUsername', title: 'chess.com username', type: 'string', description: 'Shows your live rapid, blitz and bullet ratings on the laptop and phone.', validation: (Rule: any) => Rule.regex(/^[A-Za-z0-9_-]{3,25}$/, { name: 'chess.com username' }).warning() }),
    defineField({ name: 'frameImage', title: 'Office frame photo', type: 'image', options: { hotspot: true }, description: 'Shown inside the picture frame in the illustrated office. Falls back to the drawn silhouette.' }),
    localizedString('frameCaption', 'Office frame caption (a few words)'),
    defineField({
      name: 'bookmarks', title: 'Laptop browser bookmarks', type: 'array',
      of: [{ type: 'object', name: 'bookmark', fields: [
        { name: 'label', title: 'Label', type: 'localizedText', validation: (Rule: any) => Rule.required() },
        { name: 'url', title: 'URL', type: 'url', validation: (Rule: any) => Rule.required().uri({ scheme: ['http', 'https'] }) },
      ], preview: { select: { title: 'label.en', subtitle: 'url' } } }],
    }),
    defineField({
      name: 'linkedinPosts', title: 'Corkboard: LinkedIn posts', type: 'array',
      description: 'Paste the post URL and a short excerpt in each language. Newest first.',
      of: [{ type: 'object', name: 'linkedinPost', fields: [
        { name: 'url', title: 'Post URL', type: 'url', validation: (Rule: any) => Rule.required().uri({ scheme: ['https'] }) },
        { name: 'excerpt', title: 'Excerpt', type: 'object', fields: [
          { name: 'en', title: 'English', type: 'text', rows: 3 },
          { name: 'ar', title: 'Arabic', type: 'text', rows: 3 },
        ] },
        { name: 'date', title: 'Date', type: 'date' },
      ], preview: { select: { title: 'excerpt.en', subtitle: 'url' } } }],
    }),
  ],
  preview: { select: { title: 'name.en', media: 'profileImage' } },
});
