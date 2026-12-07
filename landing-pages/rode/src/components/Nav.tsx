import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CONTACT, LANGS } from '../content/site';
import { useLang, useSite } from '../content/useSite';
import { Logo } from './ui';

export function Nav() {
  const { nav } = useSite();
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  // clear over the opening, solid once the page has moved
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 8);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  return (
    <header className={`on-dark sticky top-0 z-50 text-hero-fg transition-colors duration-300 ${scrolled || open ? 'bg-hero/85 backdrop-blur-xl' : ''}`}>
      <div className="mx-auto flex h-(--nav-height) max-w-7xl items-center gap-3 px-5 xl:gap-10">
        <Logo />
        <nav aria-label={nav.menu} className="hidden text-sm font-medium lg:flex lg:gap-4 xl:gap-7">
          {nav.links.map((link) => <a key={link.href} href={link.href} className="text-hero-muted transition-colors hover:text-hero-fg">{link.label}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-3 xl:gap-5">
          <a href="#suivi" className="hidden text-sm font-semibold hover:text-accent xl:block">{nav.demo}</a>
          <div role="group" aria-label={nav.language} className="flex rounded-btn bg-hero-fg/10 p-0.5 text-xs font-semibold">
            {LANGS.map((code) => (
              <button key={code} type="button" lang={code} aria-pressed={code === lang} onClick={() => setLang(code)} className="cursor-pointer rounded-btn px-2.5 py-1.5 text-hero-muted uppercase hover:text-hero-fg aria-pressed:bg-hero-fg aria-pressed:text-hero">{code}</button>
            ))}
          </div>
          <a href={CONTACT} className="btn hidden min-h-10 bg-hero-fg text-hero lg:inline-flex">{nav.sales}</a>
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? nav.close : nav.open} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-btn bg-hero-fg/10 lg:hidden">
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label={nav.mobileMenu} className="absolute inset-x-0 top-full bg-hero px-5 pb-5 shadow-xl lg:hidden">
          {nav.links.map((link) => <a key={link.href} href={link.href} onClick={close} className="block border-b border-hero-fg/10 py-3.5 text-sm font-medium">{link.label}</a>)}
          <a href={CONTACT} onClick={close} className="btn mt-4 w-full bg-accent text-accent-fg">{nav.sales}</a>
        </nav>
      )}
    </header>
  );
}
