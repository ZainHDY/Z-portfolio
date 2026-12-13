import './room.css';
import ThemeToggle from './ThemeToggle';
import { getStrings, type Locale } from './strings';

const themeScript = `(function(){var s=document.currentScript,r=s&&s.parentElement,t=null;try{t=localStorage.getItem('th')}catch(e){}if(!t){t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}if(r)r.dataset.theme=t})()`;

/** Project pages share the room's paper, ink, fonts and day/night theme. */
export default function ProjectShell({ locale, name, altHref, children }: { locale: Locale; name: string; altHref: string; children: React.ReactNode }) {
  const t = getStrings(locale);
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const other = locale === 'ar' ? 'en' : 'ar';
  return (
    <div className="room-root proj-page" data-lang={locale} data-theme="light" dir={dir} lang={locale} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <header className="top" dir={dir}>
        <div className="brand"><a className="mark" href={`/${locale}`}>{name}<span>.</span></a><span className="eyebrow">{t.portfolio}</span></div>
        <div className="tb2">
          <a className="lang-sw" href={altHref} hrefLang={other} lang={other}>{t.langSwitch}</a>
          <ThemeToggle label={t.theme} />
        </div>
      </header>
      {children}
    </div>
  );
}
