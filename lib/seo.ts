export const locales = ['en', 'ar'] as const;
export type SiteLocale = (typeof locales)[number];

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
export const isLocale = (v: string): v is SiteLocale => (locales as readonly string[]).includes(v);

/** hreflang map for a path that exists in every locale ('' = home). Includes x-default. */
export function languageAlternates(path = '') {
  return {
    en: `${siteUrl}/en${path}`,
    ar: `${siteUrl}/ar${path}`,
    'x-default': `${siteUrl}/en${path}`,
  };
}

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

/** Strip undefined/empty values so JSON-LD stays valid and compact. */
export function clean<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj, (_k, v) => (v === '' || v === null || (Array.isArray(v) && !v.length) ? undefined : v)));
}
