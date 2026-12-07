import { Photo } from '../components/Photo';
import { Label, Title } from '../components/ui';
import { PHOTOS } from '../content/site';
import { useSite } from '../content/useSite';

export function Fleets() {
  const { fleets } = useSite();
  return (
    <section id="flottes" className="full-screen bg-bg-2 px-5 py-20 lg:py-[min(4rem,7svh)]">
      <div className="mx-auto w-full max-w-6xl">
        <Label>{fleets.label}</Label>
        <Title>{fleets.title}</Title>
        <div className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-[min(2.5rem,4.5svh)]">
          {fleets.cards.map((card, i) => (
            <figure key={card.title} className="reveal float rounded-frame bg-card p-2">
              <Photo file={PHOTOS.fleets[i]} alt={card.alt} className="h-64 w-full rounded-card lg:h-[min(23rem,40svh)]" />
              <figcaption className="px-3 pt-3 pb-2">
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="mt-1 text-sm text-muted">{card.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
