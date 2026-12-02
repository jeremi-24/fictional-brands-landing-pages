import { Analytics } from '@vercel/analytics/react';
import { useEffect, useState } from 'react';
import { LANGS, site, type Lang } from './content/site';
import { Hero, Nav } from './sections/Hero';
import { HoldMusic } from './components/HoldMusic';
import { Footer, Pricing, Statement, Steps, Subjects, Trades, Trust } from './sections/Sections';

/* ?lang=en and ?at=<section id> open the page in a language and at a section: used for the README captures */
const query = new URLSearchParams(location.search);
const at = query.get('at');

const saved = (): Lang => {
  if (LANGS.includes(query.get('lang') as Lang)) return query.get('lang') as Lang;
  try {
    const stored = localStorage.getItem('parlo-lang');
    if (LANGS.includes(stored as Lang)) return stored as Lang;
  } catch {
    // storage may be blocked: fall back to the browser's language
  }
  const browser = navigator.language.slice(0, 2);
  return LANGS.includes(browser as Lang) ? (browser as Lang) : 'fr';
};

/** Composes the page in the chosen language. */
export function App() {
  const [lang, setLang] = useState<Lang>(saved);
  const content = site[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    try {
      localStorage.setItem('parlo-lang', lang);
    } catch {
      // a choice that is not kept is fine
    }
  }, [lang, content]);
  useEffect(() => {
    const target = at && document.getElementById(at);
    if (target) scrollTo(0, target.getBoundingClientRect().top + scrollY - 72);
  }, []);
  return (
    <>
      <Nav nav={content.nav} lang={lang} setLang={setLang} />
      <main>
        <Hero config={content.hero} />
        <Statement config={content.statement} />
        <Steps config={content.steps} />
        <Subjects config={content.subjects} />
        <Trades config={content.trades} />
        <Trust config={content.trust} />
        <Pricing config={content.pricing} />
      </main>
      <Footer invite={content.closing} config={content.footer} brand={content.nav.brand} />
      {!at && <HoldMusic labels={content.nav.music} />}
      <Analytics />
    </>
  );
}
