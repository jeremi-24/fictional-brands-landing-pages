import { Analytics } from '@vercel/analytics/react';
import { useEffect, useState } from 'react';
import { Nav } from './components/Nav';
import { LANGS, site, type Lang } from './content/site';
import { LangContext } from './content/useSite';
import { Closing } from './sections/Closing';
import { Customers } from './sections/Customers';
import { Features } from './sections/Features';
import { Fleets } from './sections/Fleets';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Pricing } from './sections/Pricing';
import { Steps } from './sections/Steps';
import { Supervision } from './sections/Supervision';
import { Tracking } from './sections/Tracking';

/* the language asked in the address (?lang=en), else the one chosen last time, else the browser's, else English */
const firstLang = (): Lang => {
  const asked = [new URLSearchParams(location.search).get('lang')];
  try {
    asked.push(localStorage.getItem('rode-lang'));
  } catch {
    // storage may be blocked: fall back to the browser's language
  }
  asked.push(navigator.language.slice(0, 2));
  return asked.find((lang): lang is Lang => LANGS.includes(lang as Lang)) ?? 'en';
};

export function App() {
  const [lang, setLang] = useState<Lang>(firstLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = site[lang].meta.title;
    try {
      localStorage.setItem('rode-lang', lang);
    } catch {
      // a choice that is not kept is fine
    }
  }, [lang]);

  // starts the entrance of each .reveal block the first time it is on screen (styles in app.css);
  // run again after a language change, which can rebuild some blocks
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-seen', '');
        observer.unobserve(target);
      }
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal:not([data-seen])').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Nav />
      <main>
        <Hero />
        <Tracking />
        <Fleets />
        <Features />
        <Supervision />
        <Steps />
        <Pricing />
        <Customers />
      </main>
      {/* the last screen holds the closing call and the footer together */}
      <div className="flex min-h-[calc(100svh-var(--nav-height))] flex-col">
        <Closing />
        <Footer />
      </div>
      <Analytics />
    </LangContext.Provider>
  );
}
