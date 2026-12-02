import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { siGooglesheets } from 'simple-icons';
import { Icon, TOOLS, type IconName } from '../components/Icon';
import { StatementCards } from '../components/Cards';
import { Mark } from '../components/Mark';
import { still, useProgress } from '../components/progress';
import type { Site } from '../content/site';

const vars = (values: Record<string, number | string>) => values as CSSProperties;

/* the two marks of the author's pages, from Phosphor Icons 2.1.1 (MIT) */
const SOCIAL: Record<string, string> = {
  github: 'M216,104v8a56.06,56.06,0,0,1-48.44,55.47A39.8,39.8,0,0,1,176,192v40a8,8,0,0,1-8,8H104a8,8,0,0,1-8-8V216H72a40,40,0,0,1-40-40A24,24,0,0,0,8,152a8,8,0,0,1,0-16,40,40,0,0,1,40,40,24,24,0,0,0,24,24H96v-8a39.8,39.8,0,0,1,8.44-24.53A56.06,56.06,0,0,1,56,112v-8a58.14,58.14,0,0,1,7.69-28.32A59.78,59.78,0,0,1,69.07,28,8,8,0,0,1,76,24a59.75,59.75,0,0,1,48,24h24a59.75,59.75,0,0,1,48-24,8,8,0,0,1,6.93,4,59.74,59.74,0,0,1,5.37,47.68A58,58,0,0,1,216,104Z',
  linkedin: 'M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z',
};

/** The problem in one sentence that lights up word by word as it scrolls, then three cards whose pieces drift at their own pace. */
export function Statement({ config }: { config: Site['statement'] }) {
  const text = useProgress<HTMLParagraphElement>();
  const facts = useProgress<HTMLDivElement>();
  const words = config.text.split(' ');
  return (
    <section id="constat" className="wrap py-16 sm:py-20">
      <p ref={text} style={vars({ '--n': words.length })} className="mx-auto max-w-6xl text-center text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.22] font-semibold tracking-[-0.03em] text-night">
        {words.map((word, i) => (
          <span key={i} style={vars({ '--i': i })} className="reveal-word">
            {word}{' '}
          </span>
        ))}
      </p>
      <div ref={facts} id="cartes" className="mt-12 scroll-mt-24">
        <StatementCards cards={config.cards} />
      </div>
    </section>
  );
}

const BRANDS = TOOLS.filter((tool) => tool !== 'phone').slice(0, 8);
/* where each tool waits around the mark, in % of the stage, far then near */
const ORBIT = [
  [-38, -34],
  [0, -42],
  [38, -34],
  [44, 0],
  [38, 34],
  [0, 42],
  [-38, 34],
  [-44, 0],
];

/** Step 1: the tools come and gather around Parlo. */
function Tools({ active }: { active: boolean }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <span className="relative grid size-28 place-items-center rounded-full bg-paper shadow-2xl shadow-night/30">
        <span className={`absolute inset-0 rounded-full border-2 border-signal/50 ${active ? 'animate-ping' : ''}`} />
        <Mark className="size-16" />
      </span>
      {BRANDS.map((tool, i) => {
        const [x, y] = ORBIT[i];
        const near = active ? 0.62 : 1.15;
        return (
          <span
            key={tool.title}
            className="absolute top-1/2 left-1/2 transition-[translate,opacity] duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            style={{ translate: `calc(-50% + ${x * near}cqw) calc(-50% + ${y * near}cqh)`, opacity: active ? 1 : 0, transitionDelay: `${i * 70}ms` }}
          >
            <span className="grid size-16 animate-float place-items-center rounded-2xl bg-paper shadow-lg shadow-night/20" style={{ animationDelay: `${i * -0.7}s` }} title={tool.title}>
              <svg className="size-8" viewBox="0 0 24 24" fill={`#${tool.hex}`} aria-hidden="true">
                <path d={tool.path} />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** Step 2: the company's documents fan out, each one marked as learned. */
function Docs({ active, docs, learned }: { active: boolean; docs: Site['steps']['docs']; learned: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      {docs.map((doc, i) => {
        const spread = (i - (docs.length - 1) / 2) * 76;
        return (
          <span
            key={doc.name}
            className="absolute flex w-[min(320px,80%)] items-center gap-3 rounded-2xl bg-paper px-5 py-4 shadow-xl shadow-night/20 transition-[translate,rotate,opacity] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            style={{ translate: `0 ${active ? spread : i * 6}px`, rotate: active ? '0deg' : `${(i - 1.5) * 5}deg`, opacity: active ? 1 : 0.4, transitionDelay: `${i * 90}ms` }}
          >
            {doc.kind === 'sheet' ? (
              <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill={`#${siGooglesheets.hex}`} aria-hidden="true">
                <path d={siGooglesheets.path} />
              </svg>
            ) : (
              <Icon name="file-text" className={`size-5 shrink-0 ${doc.kind === 'pdf' ? 'text-alert' : 'text-teal'}`} />
            )}
            <span className="min-w-0 flex-1 truncate font-semibold text-night">{doc.name}</span>
            <span
              className="inline-flex items-center gap-1 rounded-full bg-teal/12 px-2.5 py-1 text-xs font-semibold text-teal transition-opacity duration-500"
              style={{ opacity: active ? 1 : 0, transitionDelay: `${600 + i * 250}ms` }}
            >
              <Icon name="check" className="size-3.5" />
              {learned}
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** Step 3: one call, answered, then summed up. */
function Call({ active, config }: { active: boolean; config: Site['steps'] }) {
  const { call } = config;
  const appear = (delay: number) => ({ opacity: active ? 1 : 0, translate: active ? '0 0' : '0 12px', transitionDelay: `${delay}ms` });
  const line = 'transition-[opacity,translate] duration-500';
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="w-[min(400px,86%)] rounded-[24px] bg-paper p-5 shadow-2xl shadow-night/30">
        <div className="flex items-center gap-3">
          <Mark className="size-10" />
          <div className="flex-1">
            <p className="font-semibold text-night">{config.agent}</p>
            <p className="text-sm font-medium text-teal">{call.topic}</p>
          </div>
        </div>
        <div aria-hidden="true" className="mt-4 flex h-8 items-center gap-[3px]">
          {Array.from({ length: 26 }, (_, i) => (
            <span key={i} className={`h-full flex-1 rounded-full bg-signal ${active ? 'animate-wave' : 'scale-y-20'}`} style={{ animationDelay: `${(i % 7) * -0.13}s` }} />
          ))}
        </div>
        <p className={`mt-4 rounded-2xl rounded-tl-sm bg-cream px-4 py-3 text-sm font-medium text-night/80 ${line}`} style={appear(200)}>
          <span className="font-semibold text-night">{config.you} : </span>
          {call.asks}
        </p>
        <p className={`mt-2 ml-6 rounded-2xl rounded-tr-sm bg-night px-4 py-3 text-sm font-medium text-cream ${line}`} style={appear(900)}>
          <span className="font-semibold text-signal">{config.agent} : </span>
          {call.answer}
        </p>
        <p className={`mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal/12 px-3 py-1 text-xs font-semibold text-teal ${line}`} style={appear(1700)}>
          <Icon name="check" className="size-3.5" />
          {call.summary}
        </p>
      </div>
    </div>
  );
}

/** The ground the step pictures stand on: the halo colours, drifting with the scroll. */
function Stage({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative isolate overflow-hidden rounded-[28px] bg-night [container-type:size] ${className}`}>
      <div aria-hidden="true" className="drift absolute inset-x-0 -top-[15%] -z-10 h-[130%] bg-halo" style={vars({ '--k': -120 })} />
      <div aria-hidden="true" className="pointer-events-none absolute -top-1/4 -right-1/4 -z-10 size-[70%] animate-leak rounded-full bg-signal/25 blur-3xl" />
      {children}
    </div>
  );
}

/** How it works: the steps scroll on the left, the picture of the current one stays in view on the right. */
export function Steps({ config }: { config: Site['steps'] }) {
  const section = useProgress<HTMLElement>();
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(Number((entry.target as HTMLElement).dataset.step))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    blocks.current.forEach((block) => block && watch.observe(block));
    return () => watch.disconnect();
  }, []);
  const visual = (i: number, on: boolean) =>
    i === 0 ? <Tools active={on} /> : i === 1 ? <Docs active={on} docs={config.docs} learned={config.learned} /> : <Call active={on} config={config} />;

  return (
    <section ref={section} id="produit" className="wrap scroll-mt-20 py-12">
      <h2 className="max-w-2xl text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-night">{config.title}</h2>
      <p className="mt-4 text-lg font-semibold text-night/65">{config.text}</p>
      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-14">
        <div>
          {config.items.map((item, i) => (
            <div
              key={item.title}
              data-step={i}
              ref={(el) => {
                blocks.current[i] = el;
              }}
              className="flex flex-col justify-center py-8 md:min-h-[58svh]"
            >
              <span className="text-lg font-bold text-signal-deep tabular-nums">0{i + 1}</span>
              <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight font-semibold tracking-[-0.03em] text-night">{item.title}</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed font-medium text-night/70">{item.text}</p>
              <Stage className="mt-8 h-80 md:hidden">{visual(i, true)}</Stage>
            </div>
          ))}
        </div>
        <div className="hidden md:block">
          <Stage className="sticky top-28 h-[min(600px,74svh)]">
            {config.items.map((item, i) => (
              <div
                key={item.title}
                aria-hidden={active !== i}
                className={`absolute inset-0 transition-[opacity,scale] duration-700 ${active === i ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'}`}
              >
                {visual(i, active === i)}
              </div>
            ))}
          </Stage>
        </div>
      </div>
    </section>
  );
}

/** A short tick, like an iPhone's wheel, and a buzz on phones that have one. Browsers only allow sound after a first click or key. */
function useTicks() {
  const context = useRef<AudioContext | null>(null);
  const [on, setOn] = useState(true);
  const enabled = useRef(on);
  enabled.current = on;
  useEffect(() => {
    const wake = () => {
      context.current ??= new AudioContext();
      void context.current.resume();
    };
    addEventListener('pointerdown', wake);
    addEventListener('keydown', wake);
    return () => {
      removeEventListener('pointerdown', wake);
      removeEventListener('keydown', wake);
    };
  }, []);
  const tick = () => {
    const ctx = context.current;
    if (!enabled.current || !ctx || ctx.state !== 'running') return;
    const at = ctx.currentTime;
    const tone = ctx.createOscillator();
    const level = ctx.createGain();
    tone.type = 'triangle';
    tone.frequency.setValueAtTime(320, at);
    tone.frequency.exponentialRampToValueAtTime(110, at + 0.03);
    level.gain.setValueAtTime(0.0001, at);
    level.gain.exponentialRampToValueAtTime(0.22, at + 0.002);
    level.gain.exponentialRampToValueAtTime(0.0001, at + 0.045);
    tone.connect(level).connect(ctx.destination);
    tone.start(at);
    tone.stop(at + 0.05);
    try {
      navigator.vibrate?.(6);
    } catch {
      // no buzz on this device
    }
  };
  return { on, setOn, tick };
}

/** One subject as a badge of frosted glass; all have one width, so that the scale alone tells their rank. */
function Badge({ item, className = '' }: { item: Site['subjects']['items'][number]; className?: string }) {
  return (
    <span className={`flex w-[min(480px,74vw)] items-center justify-center gap-4 rounded-full bg-white/40 py-3 pr-6 pl-3 text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] whitespace-nowrap text-night shadow-xl ring-1 shadow-night/10 ring-white/60 ${className}`}>
      <span className="grid size-[1.6em] shrink-0 place-items-center rounded-full bg-night text-signal">
        <Icon name={item.icon as IconName} className="size-[0.7em]" />
      </span>
      {item.topic}
    </span>
  );
}

/** Every subject: the frame settles in the middle of the screen, then only the subjects turn, like a wheel; the one in the middle is the largest. */
export function Subjects({ config }: { config: Site['subjects'] }) {
  const { items } = config;
  const badges = useRef<(HTMLLIElement | null)[]>([]);
  const last = useRef(-1);
  const [current, setCurrent] = useState(0);
  const [calm] = useState(still);
  const ticks = useTicks();
  const place = (raw: number) => {
    // a still moment on landing and before leaving: the frame settles first, then the wheel turns
    const p = Math.min(1, Math.max(0, (raw - 0.1) / 0.8));
    const at = p * (items.length - 1);
    badges.current.forEach((badge, i) => {
      if (!badge) return;
      const d = i - at;
      const away = Math.abs(d);
      badge.style.transform = `translate(-50%, -50%) translate3d(0, ${d * 92}px, 0) scale(${Math.max(0.42, 1 - away * 0.17)})`;
      badge.style.opacity = String(Math.max(0, 1 - away * 0.3));
    });
    const index = Math.round(at);
    if (index !== last.current) {
      if (last.current !== -1) ticks.tick();
      last.current = index;
      setCurrent(index);
    }
  };
  const pin = useProgress<HTMLDivElement>('pin', place);
  useEffect(() => place(0), []); // eslint-disable-line react-hooks/exhaustive-deps

  const head = (
    <div className="wrap pt-12">
      <h2 className="max-w-xl text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-night">{config.title}</h2>
      <p className="mt-3 max-w-lg text-lg font-semibold text-night/65">{config.text}</p>
    </div>
  );

  if (calm)
    return (
      <section id="usages" className="scroll-mt-20 pb-12">
        {head}
        <ul className="wrap mt-8 flex flex-wrap gap-3">
          {items.map((item) => (
            <li key={item.topic}>
              <Badge item={item} className="w-auto text-xl" />
            </li>
          ))}
        </ul>
      </section>
    );

  return (
    <section id="usages" className="scroll-mt-20">
      {head}
      <div ref={pin} id="roue" className="relative h-[300svh]">
        <div className="sticky top-18 flex h-[calc(100svh-4.5rem)] items-center">
          <div className="wrap">
            <div className="relative isolate h-[min(680px,calc(100svh-7.5rem))] overflow-hidden rounded-[28px] bg-night">
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-halo" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-1/3 -left-1/4 -z-10 size-[70%] animate-leak rounded-full bg-signal/25 blur-3xl" />
              <ul aria-label={config.title}>
                {items.map((item, i) => (
                  <li
                    key={item.topic}
                    ref={(el) => {
                      badges.current[i] = el;
                    }}
                    className="absolute top-1/2 left-1/2 will-change-transform"
                  >
                    <Badge item={item} className={i === current ? 'bg-white/60 backdrop-blur-xl' : ''} />
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => ticks.setOn((on) => !on)}
                aria-pressed={ticks.on}
                aria-label={ticks.on ? config.soundOff : config.soundOn}
                title={ticks.on ? config.soundOff : config.soundOn}
                className="absolute top-5 right-5 grid size-11 cursor-pointer place-items-center rounded-full bg-white/50 text-night ring-1 ring-white/60 transition-colors hover:bg-white/80"
              >
                <Icon name={ticks.on ? 'volume-2' : 'volume-x'} className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One photo of a trade: no words, the picture says it; a soft ground until it comes. */
function Tile({ item, wide }: { item: Site['trades']['items'][number]; wide: boolean }) {
  const [shown, setShown] = useState(true);
  return (
    <figure className={`relative h-60 shrink-0 overflow-hidden rounded-[24px] bg-halo sm:h-72 ${wide ? 'w-[26rem]' : 'w-72'}`}>
      {shown && <img src={item.picture} alt={item.name} loading="lazy" onError={() => setShown(false)} className="size-full object-cover" />}
    </figure>
  );
}

/** For your trade: two rows of photos crossing each other as the page scrolls. */
export function Trades({ config }: { config: Site['trades'] }) {
  const band = useProgress<HTMLDivElement>();
  const rows = [config.items, [...config.items].reverse()];
  return (
    <section id="metiers" className="scroll-mt-20 py-12">
      <div className="wrap">
        <h2 className="max-w-xl text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-night">{config.title}</h2>
        <p className="mt-3 max-w-lg text-lg font-semibold text-night/65">{config.text}</p>
      </div>
      <div ref={band} className="mt-8 space-y-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="flex w-max gap-4 will-change-transform" style={{ transform: `translateX(calc((var(--p, 0.5) - 0.5) * ${r ? 280 : -280}px - ${r ? 320 : 180}px))` }}>
            {[...row, ...row, ...row].map((item, i) => (
              <Tile key={i} item={item} wide={(i + r) % 3 === 0} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Pricing: three plans side by side, the one most chosen on the night and a little taller; the action right under each price. */
export function Pricing({ config }: { config: Site['pricing'] }) {
  return (
    <section id="tarifs" className="wrap scroll-mt-20 py-12">
      <h2 className="max-w-xl text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-night">{config.title}</h2>
      <p className="mt-3 max-w-lg text-lg font-semibold text-night/65">{config.text}</p>
      <div className="mt-10 grid items-center gap-4 lg:grid-cols-3">
        {config.plans.map((plan) => {
          const featured = plan.badge !== '';
          return (
            <article
              key={plan.name}
              className={`relative isolate flex flex-col overflow-hidden rounded-[28px] p-7 sm:p-8 ${
                featured ? 'bg-night text-cream ring-2 shadow-[0_40px_80px_-30px_rgb(20_38_43/0.7)] ring-signal lg:py-12' : 'bg-white text-night shadow-[0_30px_60px_-35px_rgb(20_38_43/0.45)] ring-1 ring-night/8'
              }`}
            >
              {featured && <span aria-hidden="true" className="absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-signal/30 blur-3xl" />}
              <p className="flex items-center justify-between gap-3">
                <span className="text-xl font-semibold">{plan.name}</span>
                {featured && <span className="rounded-full bg-signal px-3 py-1 text-xs font-bold text-night">{plan.badge}</span>}
              </p>
              <p className={`mt-1.5 font-medium ${featured ? 'text-cream/65' : 'text-night/60'}`}>{plan.pitch}</p>
              <p className="mt-7 flex items-baseline gap-1.5">
                <span className={`leading-none font-semibold tracking-[-0.04em] ${/\d/.test(plan.price) ? 'text-6xl' : 'text-5xl'}`}>{plan.price}</span>
                {/\d/.test(plan.price) && <span className={`font-semibold ${featured ? 'text-cream/60' : 'text-night/55'}`}>{config.perMonth}</span>}
              </p>
              <span className={`mt-4 self-start rounded-full px-3 py-1 text-sm font-semibold ${featured ? 'bg-cream/10 text-cream' : 'bg-cream text-night'}`}>{plan.minutes}</span>
              <a
                href="#demo"
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-4 text-lg font-semibold transition-colors ${
                  featured ? 'bg-signal text-night shadow-lg shadow-signal/30 hover:bg-cream' : 'bg-night text-cream hover:bg-teal'
                }`}
              >
                {plan.cta}
                <Icon name="arrow-up-right" />
              </a>
              <p className={`mt-2.5 text-center text-sm font-medium ${featured ? 'text-cream/55' : 'text-night/50'}`}>{config.reassure}</p>
              <ul className={`mt-7 space-y-3 border-t pt-7 font-medium ${featured ? 'border-cream/12' : 'border-night/10'}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className={`grid size-6 shrink-0 place-items-center rounded-full ${featured ? 'bg-signal text-night' : 'bg-teal/12 text-teal'}`}>
                      <Icon name="check" className="size-3.5" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* the heights of the voice drawn across the trust band */
const VOICE = Array.from({ length: 72 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)));

/** The reassurance, on the night: four promises rising in turn, a voice growing under them as you scroll. */
export function Trust({ config }: { config: Site['trust'] }) {
  const band = useProgress<HTMLDivElement>();
  return (
    <section id="securite" className="scroll-mt-20 py-6">
      <div ref={band} className="relative isolate w-full overflow-hidden rounded-[40px] bg-night pt-20 pb-40 text-cream">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 flex h-40 items-end gap-1.5 px-4" style={{ transform: 'translateX(calc((var(--p, 0.5) - 0.5) * -160px))' }}>
        {VOICE.map((height, i) => (
          <span key={i} className="flex-1 origin-bottom rounded-t-full bg-signal/30" style={{ height: '100%', transform: `scaleY(calc(${height.toFixed(3)} * (0.15 + var(--p, 1) * 0.85)))` }} />
        ))}
      </div>
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 className="max-w-md text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em]">{config.title}</h2>
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {config.items.map((item, i) => (
            <div key={item.title} style={vars({ '--i': i })} className="rise-in">
              <span className="grid size-12 place-items-center rounded-full bg-signal text-night">
                <Icon name={item.icon as IconName} className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed font-medium text-cream/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

/** The end of the page, square and across the whole width: the last invitation over the sequel of the opening's picture, then the links on the night, the name rising from the bottom. */
export function Footer({ invite, config, brand }: { invite: Site['closing']; config: Site['footer']; brand: string }) {
  const frame = useProgress<HTMLDivElement>();
  const foot = useProgress<HTMLDivElement>();
  const [shown, setShown] = useState(true);
  return (
    <footer className="mt-6">
      <div ref={frame} id="demo" className="relative isolate scroll-mt-20 overflow-hidden bg-night py-16 text-center sm:py-20">
        <div aria-hidden="true" className="drift absolute inset-x-0 -top-[15%] -z-20 h-[130%] bg-halo" style={vars({ '--k': -100 })}>
          {shown && <img src={invite.picture} alt="" loading="lazy" onError={() => setShown(false)} className="size-full object-cover" />}
        </div>
        {/* a soft clearing behind the words, so they read over the picture */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_44%_62%_at_50%_50%,color-mix(in_oklab,var(--color-cream)_90%,transparent),transparent_78%)]" />
        <div className="wrap">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4.4rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-night">{invite.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed font-semibold text-night/75">{invite.text}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#demo" className="group inline-flex items-center gap-3 rounded-full bg-night py-2.5 pr-2.5 pl-7 text-lg font-semibold text-cream shadow-xl shadow-night/25 transition-colors hover:bg-teal">
              {invite.cta}
              <span className="grid size-11 place-items-center rounded-full bg-signal text-night transition-transform group-hover:scale-105">
                <Icon name="arrow-up-right" className="size-5" />
              </span>
            </a>
            <a href="#produit" className="inline-flex items-center rounded-full border border-night/25 bg-cream/70 px-7 py-4 text-lg font-semibold text-night transition-colors hover:bg-cream">
              {invite.more}
            </a>
          </div>
        </div>
      </div>

      <div ref={foot} className="relative isolate overflow-hidden bg-night pt-12 text-cream">
        <div className="wrap">
          <div className="grid gap-10 pb-10 md:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
            <div>
              <a href="#top" className="inline-flex items-center gap-2.5 text-lg font-semibold">
                <Mark />
                {brand}
              </a>
              <p className="mt-3 max-w-xs font-medium text-cream/65">{config.text}</p>
              <ul aria-label={config.social} className="mt-5 flex gap-2">
                {config.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} aria-label={link.label} className="grid size-11 place-items-center rounded-full border border-cream/15 transition-colors hover:border-cream/50 hover:bg-cream/5">
                      <svg viewBox="0 0 256 256" className="size-5 fill-current" aria-hidden="true">
                        <path d={SOCIAL[link.icon]} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {config.columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="text-sm font-semibold text-cream/50">{column.title}</p>
                <ul className="mt-4 space-y-3 font-medium">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-cream/80 transition-colors hover:text-cream">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-3 border-t border-cream/12 py-6 text-sm font-medium text-cream/55">
            <span>{config.copyright}</span>
            <a href={config.source.href} className="transition-colors hover:text-cream">
              {config.source.label}
            </a>
          </div>
        </div>
        {/* the name, rising as the page ends */}
        <p aria-hidden="true" className="drift -mb-[0.22em] text-center text-[clamp(6rem,24vw,22rem)] leading-none font-bold tracking-[-0.06em] text-cream/[0.06] select-none" style={vars({ '--k': -140 })}>
          {brand.toLowerCase()}
        </p>
      </div>
    </footer>
  );
}
