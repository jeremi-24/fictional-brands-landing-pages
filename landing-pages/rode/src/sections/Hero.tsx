import { Boxes, Check, Hexagon, Orbit, Pentagon, Shapes, Triangle, Truck } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Badge, Title } from '../components/ui';
import { CONTACT, HERO_CARDS, PARTNERS, PHOTOS } from '../content/site';
import { useSite } from '../content/useSite';

const MARKS = [Hexagon, Boxes, Triangle, Orbit, Pentagon, Shapes];

function VehicleCard({ vehicle }: { vehicle: (typeof HERO_CARDS)[number] }) {
  const { hero, names } = useSite();
  return (
    <div className="float w-48 rounded-card bg-card p-2.5 text-[0.6875rem] leading-4 text-fg">
      <div className="flex items-center gap-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-card-2" aria-hidden><Truck className="size-3.5" /></span>
        <p className="min-w-0 flex-1 text-xs leading-tight font-semibold">{names[vehicle.id]}<span className="block text-[0.625rem] font-normal text-muted">{vehicle.id}</span></p>
        <Badge status={vehicle.status} />
      </div>
      <dl className="mt-2">
        {[...hero.rows[vehicle.id], [hero.fuel, `${vehicle.fuel} %`]].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-2">
            <dt className="text-muted">{label}</dt>
            <dd className="font-semibold whitespace-nowrap">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-1.5 h-1 overflow-clip rounded-full bg-card-2" aria-hidden>
        <div className={`h-full rounded-full ${vehicle.status === 'alert' ? 'bg-warn' : 'bg-route'}`} style={{ width: `${vehicle.fuel}%` }} />
      </div>
    </div>
  );
}

export function Hero() {
  const { hero } = useSite();
  // the picture fills the screen, words on the left, half way down.
  // The section goes up under the bar, so the first screen is one whole
  return (
    <section id="accueil" className="on-dark relative -mt-(--nav-height) flex flex-col bg-hero pt-(--nav-height) text-hero-fg lg:h-svh lg:min-h-[32rem]">
      <div className="relative z-10 px-5 pt-8 pb-8 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:left-[max(calc((100%-80rem)/2),0px)] lg:w-[min(37rem,48%)] lg:p-0 lg:pl-5">
        <div><Title as="h1" size="display-xl">{hero.title}</Title></div>
        <div>
          <p className="reveal mt-3 max-w-md text-hero-muted lg:text-[length:min(1rem,2.8svh)]">{hero.text}</p>
          <div className="reveal mt-4 flex flex-wrap gap-2.5">
            <a href={CONTACT} className="btn bg-accent text-accent-fg">{hero.primary}</a>
            <a href="#suivi" className="btn bg-hero-fg/10 inset-ring inset-ring-hero-fg/25">{hero.secondary}</a>
          </div>
          <ul className="reveal mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-hero-muted">
            {hero.points.map((line) => (
              <li key={line} className="flex items-center gap-1.5"><Check className="size-3.5 text-accent" aria-hidden />{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative h-96 overflow-clip lg:absolute lg:inset-0 lg:h-auto">
        <img src={`/photos/${PHOTOS.hero.file}`} alt={hero.alt} fetchPriority="high" className="absolute inset-0 size-full object-cover object-[65%_60%] brightness-[0.8] saturate-[0.85]" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-hero via-hero/60 via-32% to-transparent to-62% lg:block" aria-hidden />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-hero/85 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-hero to-transparent" aria-hidden />
        {/* the cards are placed in the part of the picture left free by the bar and the logos */}
        <ul aria-label={hero.cardsLabel} className="absolute inset-0 lg:top-(--nav-height) lg:bottom-24">
          {HERO_CARDS.map((card, i) => (
            // on a small screen only the last card shows, in the corner
            <li key={card.id} className="pop absolute bottom-3 left-3 max-lg:not-last:hidden lg:top-(--y) lg:bottom-auto lg:left-(--x)" style={{ '--x': `${card.x}%`, '--y': `${card.y}%`, animationDelay: `${600 + i * 350}ms` } as CSSProperties}>
              <VehicleCard vehicle={card} />
            </li>
          ))}
        </ul>
      </div>

      <ul className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-3 gap-y-4 px-5 py-8 md:grid-cols-6 lg:mt-auto lg:py-[min(2rem,4svh)]">
        {PARTNERS.map((name, i) => {
          const Mark = MARKS[i % MARKS.length];
          return (
            <li key={name} className="flex items-center justify-center gap-2 text-sm font-semibold tracking-tight text-hero-fg/55 sm:text-base">
              <Mark className="size-5" aria-hidden />{name}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
