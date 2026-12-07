import { Check } from 'lucide-react';
import { useState } from 'react';
import { Label, Title } from '../components/ui';
import { CONTACT, CURRENCY, FEATURED_PLAN, PRICES } from '../content/site';
import { useSite } from '../content/useSite';
import { monthlyPrice } from '../logic';

export function Pricing() {
  const { pricing, locale } = useSite();
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: CURRENCY, minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const [yearly, setYearly] = useState(false);
  return (
    <section id="tarifs" className="full-screen bg-bg px-5 py-20 lg:py-[min(4rem,7svh)]">
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <Label>{pricing.label}</Label>
            <Title>{pricing.title}</Title>
            <p className="mt-2 text-sm text-muted">{pricing.note}</p>
          </div>
          <div className="float inline-flex rounded-btn bg-card p-1 text-sm font-semibold" role="group" aria-label={pricing.periodLabel}>
            {pricing.periods.map((label, i) => (
              <button key={label} type="button" aria-pressed={yearly === !!i} onClick={() => setYearly(!!i)} className="cursor-pointer rounded-btn px-4 py-2 text-muted aria-pressed:bg-fg aria-pressed:text-bg">{label}</button>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-4">
          {pricing.plans.map((plan, i) => {
            const price = PRICES[i];
            const featured = i === FEATURED_PLAN;
            return (
            <article key={plan.name} className={`reveal float flex flex-col rounded-frame bg-card p-6 lg:p-5 ${featured ? 'outline-2 outline-accent' : ''}`}>
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm opacity-70">{plan.intro}</p>
              <p className="mt-6 min-h-16 lg:mt-3 lg:min-h-14">
                <span className="display display-l">{price === null ? pricing.onQuote : money.format(monthlyPrice(price, yearly))}</span>
                {!!price && <span className="text-sm opacity-70"> {pricing.perMonth}</span>}
                {!!price && <span className="block text-xs opacity-70">{pricing.perVehicle}{yearly ? pricing.paidYearly : ''}</span>}
              </p>
              <a href={CONTACT} className={`btn mt-4 lg:mt-3 ${featured ? 'bg-accent text-accent-fg' : 'bg-card-2 text-fg'}`}>{plan.action}</a>
              <ul className="mt-6 text-sm lg:mt-3">
                {plan.lines.map((line) => <li key={line} className="flex items-center gap-2.5 py-2 lg:py-[min(0.5rem,0.9svh)]"><Check className="size-4 shrink-0 text-route" aria-hidden />{line}</li>)}
              </ul>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
