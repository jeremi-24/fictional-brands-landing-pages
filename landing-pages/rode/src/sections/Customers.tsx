import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Label, Title } from '../components/ui';
import { useSite } from '../content/useSite';

const arrow = 'float grid size-11 cursor-pointer place-items-center rounded-full bg-card hover:bg-card-2';

export function Customers() {
  const { customers, quoteMarks } = useSite();
  const [index, setIndex] = useState(0);
  const { quotes } = customers;
  const quote = quotes[index];
  const move = (by: number) => setIndex((index + by + quotes.length) % quotes.length);
  return (
    <section id="avis" className="full-screen bg-bg-2 px-5 py-20 lg:py-[min(4rem,7svh)]">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <Label>{customers.label}</Label>
            <Title>{customers.title}</Title>
            <p className="mt-3 text-sm text-muted">{customers.note}</p>
            <div className="mt-6 flex gap-2">
              <button type="button" onClick={() => move(-1)} aria-label={customers.previous} className={arrow}><ChevronLeft className="size-5" /></button>
              <button type="button" onClick={() => move(1)} aria-label={customers.next} className={arrow}><ChevronRight className="size-5" /></button>
            </div>
          </div>
          <figure className="reveal float flex min-h-64 flex-col justify-between rounded-frame bg-card p-7 lg:p-8" aria-live="polite">
            <blockquote className="display display-m">{quoteMarks[0]}{quote.text}{quoteMarks[1]}</blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="block font-semibold">{quote.name}</span>
              <span className="text-muted">{quote.role}</span>
            </figcaption>
          </figure>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 lg:mt-[min(2.5rem,4.5svh)] lg:grid-cols-4">
          {customers.figures.map(([value, label]) => (
            <li key={label} className="reveal float rounded-card bg-card p-4">
              <span className="display display-l block text-route">{value}</span>
              <span className="mt-1 block text-sm text-muted">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
