import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';
import { notFound } from 'next/navigation';
import { getSiteSettings } from '@/lib/sanity/queries';
import { isLocale, languageAlternates, locales, siteUrl, type SiteLocale } from '@/lib/seo';
import ViewTracker from '@/components/ViewTracker';
import '../(site)/globals.css';
import '../(site)/ui-overrides.css';

const tajawal = Tajawal({ subsets: ['arabic'], weight: ['400', '500', '700', '800'], variable: '--font-arabic' });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale: SiteLocale = isLocale(params.locale) ? params.locale : 'en';
  const settings = await getSiteSettings(locale);
  const title = settings?.name ? `${settings.name} — ${settings.role || 'Portfolio'}` : 'Portfolio';
  const brandMarkUrl = settings?.brandMark?.asset?.url;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description: settings?.heroLede || '',
    alternates: { canonical: `${siteUrl}/${locale}`, languages: languageAlternates() },
    icons: brandMarkUrl ? { icon: brandMarkUrl, shortcut: brandMarkUrl, apple: brandMarkUrl } : undefined,
  };
}

export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  return (
    <html lang={locale} dir={dir} className={tajawal.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Noto+Serif+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className={`locale-root ${tajawal.variable}`} lang={locale} dir={dir}>
          <ViewTracker />
          {children}
        </div>
      </body>
    </html>
  );
}
