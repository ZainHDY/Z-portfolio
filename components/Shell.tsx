import SiteNav from '@/components/SiteNav';

type Locale = 'en' | 'ar';

/** Sidebar + content column used by the home sections, project pages and the 404. */
export default function Shell({ locale, settings, children }: { locale: Locale; settings?: any; children: React.ReactNode }) {
  return (
    <div className="shell">
      <SiteNav locale={locale} name={settings?.name} role={settings?.role} settings={settings} />
      <main>{children}</main>
    </div>
  );
}
