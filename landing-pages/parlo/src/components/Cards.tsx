import br from 'flag-icons/flags/1x1/br.svg';
import cn from 'flag-icons/flags/1x1/cn.svg';
import de from 'flag-icons/flags/1x1/de.svg';
import es from 'flag-icons/flags/1x1/es.svg';
import fr from 'flag-icons/flags/1x1/fr.svg';
import gb from 'flag-icons/flags/1x1/gb.svg';
import inFlag from 'flag-icons/flags/1x1/in.svg';
import it from 'flag-icons/flags/1x1/it.svg';
import jp from 'flag-icons/flags/1x1/jp.svg';
import kr from 'flag-icons/flags/1x1/kr.svg';
import nl from 'flag-icons/flags/1x1/nl.svg';
import pl from 'flag-icons/flags/1x1/pl.svg';
import pt from 'flag-icons/flags/1x1/pt.svg';
import sa from 'flag-icons/flags/1x1/sa.svg';
import tr from 'flag-icons/flags/1x1/tr.svg';
import us from 'flag-icons/flags/1x1/us.svg';
import type { CSSProperties, ReactNode } from 'react';
import { useState } from 'react';
import { CALLS_PICTURE, type Site } from '../content/site';
import { Icon } from './Icon';
import { Mark } from './Mark';
import { still } from './progress';

type Cards = Site['statement']['cards'];
const vars = (values: Record<string, number | string>) => values as CSSProperties;

/* the flags of the languages Parlo speaks, from flag-icons (MIT): two rows passing in opposite directions */
const FLAGS = [
  [gb, us, fr, de, es, it, pt, br],
  [nl, cn, jp, kr, sa, inFlag, tr, pl],
];

/* a few stars for the night sky: left %, top %, size px, delay s */
const STARS = [
  [8, 14, 2, 0], [18, 30, 1.5, 1.2], [27, 10, 2, 2.1], [36, 24, 1.5, 0.6], [44, 8, 2, 1.8], [55, 20, 1.5, 0.3],
  [63, 12, 2, 2.6], [72, 28, 1.5, 1], [81, 9, 2, 1.5], [90, 22, 1.5, 0.8], [12, 44, 1.5, 2.3], [94, 40, 2, 0.1],
];

/** A card: a title and a line on top, a piece of the product below, cut by the edge. */
function Card({ title, text, dark = false, className = '', children }: { title: string; text: string; dark?: boolean; className?: string; children: ReactNode }) {
  return (
    <article className={`relative isolate overflow-hidden rounded-[28px] p-7 sm:p-8 ${dark ? 'bg-night text-cream' : 'bg-paper text-night'} ${className}`}>
      <h3 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">{title}</h3>
      <p className="mt-2 max-w-xs text-[0.95rem] leading-snug font-medium opacity-65">{text}</p>
      {children}
    </article>
  );
}

/**
 * Open all hours: a clock whose hands never stop, over a sky that turns from day to night and back.
 * One turn of the day lasts a minute; the sky, the ink and the hands follow the same clock.
 */
function Hours({ hours }: { hours: Cards['hours'] }) {
  return (
    <article className="relative isolate h-[400px] animate-day-ink overflow-hidden rounded-[28px] p-7 sm:p-8">
      {/* day: a warm light sky, a sun's glow, two clouds */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-peach)_55%,var(--color-paper)),var(--color-paper)_70%)]">
        <span className="absolute -top-16 -right-10 size-64 rounded-full bg-signal/25 blur-3xl" />
      </div>
      {/* night: deep petrol, stars, a crescent, faint clouds */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 animate-night opacity-0 bg-[linear-gradient(180deg,var(--color-night),var(--color-petrol))]">
        {STARS.map(([left, top, size, delay]) => (
          <span key={`${left}-${top}`} className="absolute animate-twinkle rounded-full bg-cream" style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }} />
        ))}
        <span className="absolute top-8 right-10 size-9 rounded-full shadow-[inset_-9px_-3px_0_0_var(--color-cream)]" />
      </div>
      <span aria-hidden="true" className="absolute top-[34%] -left-10 -z-10 h-10 w-44 animate-cloud rounded-full bg-white/45 blur-xl" />
      <span aria-hidden="true" className="absolute top-[52%] right-[-3rem] -z-10 h-8 w-36 animate-cloud rounded-full bg-white/35 blur-xl [animation-delay:-14s]" />

      <h3 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">{hours.title}</h3>
      <p className="mt-2 max-w-xs text-[0.95rem] leading-snug font-medium opacity-65">{hours.text}</p>

      {/* the clock: twelve marks, two hands turning for ever */}
      <div className="drift absolute right-8 bottom-8 size-48 rounded-full bg-paper shadow-2xl ring-8 shadow-night/30 ring-white/40 sm:size-52" style={vars({ '--k': -40 })} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="absolute inset-0" style={{ rotate: `${i * 30}deg` }}>
            <span className={`absolute top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-night ${i % 3 === 0 ? 'h-3.5 w-1' : 'h-2 w-0.5 opacity-50'}`} />
          </span>
        ))}
        <span className="absolute inset-0 animate-hour-hand">
          <span className="absolute bottom-1/2 left-1/2 h-[28%] w-1.5 -translate-x-1/2 rounded-full bg-night" />
        </span>
        <span className="absolute inset-0 animate-minute-hand">
          <span className="absolute bottom-1/2 left-1/2 h-[38%] w-1 -translate-x-1/2 rounded-full bg-teal" />
        </span>
        <span className="absolute top-1/2 left-1/2 size-3 -translate-1/2 rounded-full bg-signal ring-2 ring-paper" />
      </div>
    </article>
  );
}

/** The photo behind the calls card, under the same gradient made lighter so that the agent shows through; the gradient alone until the photo comes. */
function Backdrop() {
  const [shown, setShown] = useState(true);
  return (
    <>
      {shown && <img src={CALLS_PICTURE} alt="" loading="lazy" onError={() => setShown(false)} className="drift absolute inset-x-0 -top-[10%] -z-20 h-[120%] w-full object-cover object-right" style={vars({ '--k': -50 })} />}
      <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-[linear-gradient(240deg,var(--color-teal),var(--color-petrol)_55%,var(--color-night))] ${shown ? 'opacity-80' : ''}`} />
    </>
  );
}

/** The three cards under the statement: open all hours, every language, a thousand calls at once. */
export function StatementCards({ cards }: { cards: Cards }) {
  const { hours, languages, parallel } = cards;
  // with motion turned off the rows stand still: one set each, to scroll with a finger
  const calm = still();
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Hours hours={hours} />

      <Card dark title={languages.title} text={languages.text} className="h-[400px]">
        {/* a wire globe, turning slowly behind the flags */}
        <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute top-[-12%] right-[-18%] -z-10 size-[420px] animate-spin-slow text-teal opacity-60">
          <g fill="none" stroke="currentColor" strokeWidth="0.6">
            <circle cx="100" cy="100" r="96" />
            {[24, 48, 72].map((r) => (
              <ellipse key={`m${r}`} cx="100" cy="100" rx={r} ry="96" />
            ))}
            {[30, 60, 82].map((y) => (
              <ellipse key={`p${y}`} cx="100" cy="100" rx="96" ry={y} />
            ))}
            <line x1="4" y1="100" x2="196" y2="100" />
          </g>
        </svg>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-8 space-y-3 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          {FLAGS.map((row, r) => (
            <div key={r} className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <ul className={`flex w-max gap-3 ${calm ? 'px-8' : r === 0 ? 'animate-marquee' : 'animate-marquee-back'} [animation-duration:30s]`}>
                {(calm ? row : [...row, ...row, ...row, ...row]).map((flag, i) => (
                  <li key={i} className="size-14 shrink-0 overflow-hidden rounded-full shadow-lg ring-2 shadow-black/30 ring-cream/15">
                    <img src={flag} alt="" className="size-full object-cover" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <article className="relative isolate grid min-h-[380px] overflow-hidden rounded-[28px] bg-night p-7 text-cream sm:p-8 md:col-span-2 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-6">
        <Backdrop />
        <div aria-hidden="true" className="absolute -bottom-40 -left-24 -z-10 size-[28rem] rounded-full bg-signal/20 blur-3xl" />
        <div className="flex flex-col md:order-2">
          <h3 className="max-w-sm text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em]">{parallel.title}</h3>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-snug font-medium text-cream/70">{parallel.text}</p>
          <a href="#demo" className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-cream px-5 py-3 text-sm font-semibold text-night transition-colors hover:bg-paper md:mt-auto">
            {parallel.cta}
            <Icon name="arrow-up-right" />
          </a>
        </div>

        {/* one Parlo, every call at once: the mark at the hub, a line running to each caller */}
        <div className="mt-8 flex flex-col justify-center md:mt-0">
          <div className="flex flex-row-reverse items-center md:justify-end">
            <span className="relative hidden size-20 shrink-0 place-items-center rounded-full bg-paper shadow-2xl shadow-black/30 md:grid">
              <span className="absolute inset-0 animate-ping rounded-full border-2 border-signal/50" />
              <Mark className="size-12" />
            </span>
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-64 w-12 shrink-0 md:block">
              {[16.7, 50, 83.3].map((y) => (
                <path key={y} d={`M100 50 C50 50 50 ${y} 0 ${y}`} fill="none" className="animate-flow stroke-signal" strokeWidth="2" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            <ul className="flex h-64 w-full flex-col justify-around md:max-w-[340px] md:flex-1">
              {parallel.calls.map((call, i) => (
                <li key={call.name} className="drift flex items-center gap-3 rounded-[14px] bg-night/90 p-2.5 shadow-xl ring-1 shadow-black/30 ring-white/10" style={vars({ '--k': [-24, -8, 8][i] })}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-teal font-semibold">{call.name.slice(0, 1)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{call.name}</span>
                    <span className="block truncate text-xs font-medium text-cream/60">
                      {call.topic}, {call.time}
                    </span>
                  </span>
                  <span aria-hidden="true" className="flex h-5 items-center gap-[3px] px-1">
                    {[0, -0.3, -0.6, -0.15, -0.45].map((delay) => (
                      <span key={delay} className="h-full w-[3px] animate-wave rounded-full bg-signal" style={{ animationDelay: `${delay - i * 0.2}s` }} />
                    ))}
                  </span>
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-[10px] bg-alert">
                    <Icon name="phone-off" className="size-4" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
