import { client } from './client';

export type Locale = 'en' | 'ar';
const localized = (field: string, locale: Locale) => `${field}.${locale}`;
// ISR: cached for an hour, refreshed instantly by the Sanity webhook (app/api/revalidate) via the 'sanity' tag.
const fetchOptions = { next: { revalidate: 3600, tags: ['sanity'] } };

export async function getSiteSettings(locale: Locale = 'en') {
  return client.fetch(`*[_type == "siteSettings"][0]{
    "name": ${localized('name', locale)}, "role": ${localized('role', locale)},
    "heroHeadline": ${localized('heroHeadline', locale)}, "heroAccent": ${localized('heroAccent', locale)},
    "heroLede": ${localized('heroLede', locale)}, "aboutBio": ${localized('aboutBio', locale)},
    "resumeIntro": ${localized('resumeIntro', locale)}, resumeFile{asset->{url}},
    profileImage, "profileImageUrl": profileImage.asset->url,
    brandMark{asset->{url}}, "brandMarkUrl": brandMark.asset->url,
    email, linkedin, github, googleScholar, chessUsername, _updatedAt,
    "frameImageUrl": frameImage.asset->url, "frameCaption": ${localized('frameCaption', locale)},
    "bookmarks": bookmarks[defined(url)]{"label": ${localized('label', locale)}, url},
    "linkedinPosts": linkedinPosts[defined(url)]{url, "excerpt": ${localized('excerpt', locale)}, date},
    "contactHeading": ${localized('contactHeading', locale)},
    "contactBody": ${localized('contactBody', locale)}, "footerWink": ${localized('footerWink', locale)}
  }`, {}, fetchOptions);
}

export async function getCategories(locale: Locale = 'en') {
  return client.fetch(`*[_type == "category"] | order(order asc){ "title": ${localized('title', locale)}, "slug": slug.current }`, {}, fetchOptions);
}

export async function getProjects(locale: Locale = 'en') {
  return client.fetch(`*[_type == "project" && draft != true] | order(order asc){
    "title": ${localized('title', locale)}, "slug": slug.current, "summary": ${localized('summary', locale)},
    image, link, tags, featured, _updatedAt, "category": category->{"title": ${localized('title', locale)}, "slug": slug.current}
  }`, {}, fetchOptions);
}

export async function getProjectBySlug(slug: string, locale: Locale = 'en') {
  return client.fetch(`*[_type == "project" && slug.current == $slug && draft != true][0]{
    "title": ${localized('title', locale)}, "summary": ${localized('summary', locale)}, image, link, tags, _updatedAt,
    "body": ${localized('body', locale)}, "category": category->{"title": ${localized('title', locale)}, "slug": slug.current}
  }`, { slug }, fetchOptions);
}

export async function getExperience(locale: Locale = 'en') {
  return client.fetch(`*[_type == "experience"] | order(order asc){
    "role": ${localized('role', locale)}, "organization": ${localized('organization', locale)},
    startDate, endDate, current, "description": ${localized('description', locale)}
  }`, {}, fetchOptions);
}

export async function getNotebookPages(locale: Locale = 'en') {
  return client.fetch(`*[_type == "notebookPage"] | order(order asc){
    "title": ${localized('title', locale)}, "text": ${localized('text', locale)}
  }`, {}, fetchOptions);
}
