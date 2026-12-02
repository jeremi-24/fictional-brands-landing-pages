import { useEffect, useRef, useState } from 'react';
import { Brief } from '../components/Brief';
import { Icon, Tool, TOOLS } from '../components/Icon';
import { Mark } from '../components/Mark';
import { useRing } from '../components/ring';
import { LANGS, PICTURE, type Lang, type Site } from '../content/site';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Nav({ nav, lang, setLang }: { nav: Site['nav']; lang: Lang; setLang: (lang: Lang) => void }) {
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const update = () => setMoved(scrollY > 12);
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, []);
  return (
    <header className={`sticky top-0 z-30 border-b bg-cream transition-colors duration-300 ${moved ? 'border-night/10' : 'border-transparent'}`}>
      <div className="wrap grid h-18 grid-cols-[1fr_auto_1fr] items-center gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-night">
          <Mark />
          {nav.brand}
        </a>
        <nav aria-label="Principale" className="hidden items-center gap-8 text-sm font-medium text-night/75 lg:flex">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className="group inline-grid text-center transition-colors hover:text-night">
              <span className="col-start-1 row-start-1 transition-[font-weight] duration-300 ease-out group-hover:font-bold">{link.label}</span>
              <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-bold">
                {link.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="col-start-3 flex items-center justify-self-end gap-3">
          <div role="group" aria-label={nav.language} className="flex rounded-full border border-night/12 p-0.5 text-xs font-semibold">
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={code === lang}
                onClick={() => setLang(code)}
                className={`cursor-pointer rounded-full px-2.5 py-1.5 uppercase transition-colors ${code === lang ? 'bg-night text-cream' : 'text-night/60 hover:text-night'}`}
              >
                {code}
              </button>
            ))}
          </div>
          <a href="#demo" className="hidden items-center gap-2 rounded-full bg-night px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teal sm:inline-flex">
            {nav.cta}
            <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>
    </header>
  );
}

/** The customers' questions, one after another on the same line: the next rises as the last one leaves. */
function Asks({ asks }: { asks: string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    setIndex(0);
    const turn = setInterval(() => setIndex((i) => (i + 1) % asks.length), 2600);
    return () => clearInterval(turn);
  }, [asks]);
  return (
    <span aria-hidden="true" className="relative block h-[1.2em] overflow-hidden text-[0.88em] text-signal-deep">
      {asks.map((ask, i) => {
        const place = i === index ? 'translate-y-0 opacity-100' : i === (index - 1 + asks.length) % asks.length ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0 transition-none';
        return (
          <span key={ask} className={`absolute inset-x-0 top-0 whitespace-nowrap transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.7,0,0.3,1)] ${place}`}>
            {ask}
          </span>
        );
      })}
    </span>
  );
}

/** The page's grid stays everywhere but here: a soft clearing of paper behind the words of the opening. */
function Clearing() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_62%_at_50%_45%,var(--color-cream)_55%,transparent_100%)]" />;
}

/** Moves the ground of the frame slower than the page: the depth of the frame. */
function useDepth() {
  const ground = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (still()) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      // at most a fifth of the frame: the room the ground has above it
      const room = (ground.current?.offsetHeight ?? 0) * 0.16;
      ground.current?.style.setProperty('transform', `translate3d(0, ${Math.min(scrollY * 0.2, room)}px, 0)`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ground;
}

export function Hero({ config }: { config: Site['hero'] }) {
  const ground = useDepth();
  const ring = useRing();
  const [shown, setShown] = useState(true);
  return (
    <div id="top" className="overflow-x-clip pb-6">
      <div className="relative isolate">
        <Clearing />
        <div className="wrap pt-6 pb-2 text-center sm:pt-8">
          <h1 className="mx-auto max-w-5xl text-[clamp(1.5rem,6.2vw,5rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-night">
            <span className="sr-only">
              {config.title.asks.join(' ')} {config.title.answer}
            </span>
            <span className="block animate-rise">
              <Asks asks={config.title.asks} />
            </span>
            <span aria-hidden="true" className="block animate-rise [animation-delay:120ms]">
              {config.title.answer}
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl animate-rise text-lg leading-relaxed font-medium text-night/75 [animation-delay:240ms]">{config.text}</p>
          <div className="mt-7 flex animate-rise flex-wrap items-center justify-center gap-3 [animation-delay:360ms]">
            <a href="#demo" className="group inline-flex items-center gap-3 rounded-full bg-night py-2 pr-2 pl-6 font-semibold text-cream transition-colors hover:bg-teal">
              {config.demo}
              <span className="grid size-9 place-items-center rounded-full bg-signal text-night transition-transform group-hover:scale-105">
                <Icon name="arrow-up-right" />
              </span>
            </a>
            <a href="#produit" className="inline-flex items-center gap-2 rounded-full border border-night/20 bg-cream px-6 py-3.5 font-semibold text-night transition-colors hover:border-night/50 hover:bg-paper">
              {config.more}
            </a>
          </div>
        </div>
      </div>

      {/* the frame: the hands holding out their phones, moving slower than the page, all pointing at the brief you give Parlo */}
      <div className="wrap mt-10">
        <div onPointerEnter={ring.start} onPointerDown={ring.start} onPointerLeave={ring.stop} className="relative isolate grid h-[min(560px,70svh)] min-h-[420px] animate-open place-items-center overflow-hidden rounded-[28px] bg-night px-4 [animation-delay:200ms]">
          <div ref={ground} aria-hidden="true" className="absolute inset-x-0 -top-[20%] -z-10 h-[125%] bg-halo will-change-transform">
            {shown && <img src={PICTURE} alt="" className="size-full object-cover" onError={() => setShown(false)} />}
          </div>
          {/* warm light drifting over the ground */}
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-1/3 -left-1/4 -z-10 size-[70%] animate-leak rounded-full bg-signal/25 blur-3xl" />
          <Brief brief={config.brief} />
        </div>

        {/* the tools, passing slowly; a finger can also scroll them, which is the only way when motion is turned off */}
        <p className="mt-12 text-center text-base font-semibold text-night/70">{config.tools}</p>
        <div className="group mt-6 overflow-x-auto overscroll-x-contain [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] [scrollbar-width:none] motion-reduce:[mask-image:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max animate-marquee gap-16 group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] motion-reduce:gap-10 motion-reduce:px-1 motion-reduce:pb-2">
            {[...TOOLS, ...TOOLS].map((tool, i) => (
              <li key={i} aria-hidden={i >= TOOLS.length ? true : undefined} className={i >= TOOLS.length ? 'motion-reduce:hidden' : undefined}>
                <Tool tool={tool} phone={config.phone} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
