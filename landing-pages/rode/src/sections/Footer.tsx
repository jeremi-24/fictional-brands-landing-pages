import { Logo } from '../components/ui';
import { AUTHOR } from '../content/site';
import { useSite } from '../content/useSite';

/* the two marks of the author's pages, from Phosphor Icons 2.1.1 (MIT) */
const SOCIAL = [
  ['LinkedIn', AUTHOR.linkedin, 'M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z'],
  ['GitHub', AUTHOR.github, 'M216,104v8a56.06,56.06,0,0,1-48.44,55.47A39.8,39.8,0,0,1,176,192v40a8,8,0,0,1-8,8H104a8,8,0,0,1-8-8V216H72a40,40,0,0,1-40-40A24,24,0,0,0,8,152a8,8,0,0,1,0-16,40,40,0,0,1,40,40,24,24,0,0,0,24,24H96v-8a39.8,39.8,0,0,1,8.44-24.53A56.06,56.06,0,0,1,56,112v-8a58.14,58.14,0,0,1,7.69-28.32A59.78,59.78,0,0,1,69.07,28,8,8,0,0,1,76,24a59.75,59.75,0,0,1,48,24h24a59.75,59.75,0,0,1,48-24,8,8,0,0,1,6.93,4,59.74,59.74,0,0,1,5.37,47.68A58,58,0,0,1,216,104Z'],
];

export function Footer() {
  const { footer } = useSite();
  return (
    <footer className="bg-bg px-5 pt-14 pb-5 lg:pt-6">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-10">
        <div>
          <Logo />
          <p className="mt-4 max-w-56 text-sm text-muted">{footer.tagline}</p>
          <ul aria-label={footer.social} className="mt-4 flex gap-2">
            {SOCIAL.map(([label, href, path]) => (
              <li key={label}>
                <a href={href} aria-label={label} className="float grid size-11 place-items-center rounded-full bg-card hover:text-route">
                  <svg viewBox="0 0 256 256" className="size-5 fill-current" aria-hidden><path d={path} /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-x-16 gap-y-8">
          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-semibold">{column.title}</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {column.links.map(([label, href]) => <li key={label}><a href={href} className="hover:text-route">{label}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-5 text-xs text-muted lg:mt-8">
        <p>{footer.copyright}</p>
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={AUTHOR.github} className="hover:text-route">{footer.made}</a>
          <a href={AUTHOR.source} className="hover:text-route">{footer.source}</a>
        </p>
      </div>
    </footer>
  );
}
