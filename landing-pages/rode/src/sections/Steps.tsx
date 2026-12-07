import { useState } from 'react';
import { Photo } from '../components/Photo';
import { Label, Title } from '../components/ui';
import { PHOTOS } from '../content/site';
import { useSite } from '../content/useSite';

export function Steps() {
  const { steps } = useSite();
  const [active, setActive] = useState(2);
  const step = steps.items[active];
  return (
    <section id="fonctionnement" className="on-dark full-screen bg-band px-5 py-20 text-band-fg lg:py-[min(4rem,7svh)]">
      <div className="mx-auto w-full max-w-6xl">
        <Label>{steps.label}</Label>
        <Title>{steps.title}</Title>
        <div className="mt-8 grid gap-6 lg:mt-[min(2.5rem,4.5svh)] lg:grid-cols-2">
          <ol className="space-y-1.5">
            {steps.items.map((item, i) => (
              <li key={item.title} className="reveal">
                <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} className="group flex w-full cursor-pointer items-start gap-4 rounded-card p-4 text-left transition-colors aria-pressed:bg-band-fg/12 lg:py-[min(1rem,1.6svh)]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-band-fg/12 text-sm font-bold group-aria-pressed:bg-accent group-aria-pressed:text-accent-fg">{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="mt-0.5 block text-sm text-band-fg/70">{item.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="reveal relative min-h-80 overflow-clip rounded-frame">
            {/* all the pictures are mounted, so changing step swaps them without waiting */}
            {steps.items.map((item, i) => <Photo key={PHOTOS.steps[i]} file={PHOTOS.steps[i]} alt={i === active ? item.alt : ''} className={`absolute! inset-0 ${i === active ? '' : 'invisible'}`} />)}
            <div className="float absolute bottom-3 left-3 w-48 rounded-card bg-card p-3 text-xs leading-5 text-fg" aria-live="polite">
              <p className="mb-1 font-semibold text-route">{step.done}</p>
              {step.card.map((line) => <p key={line} className="text-muted">{line}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
