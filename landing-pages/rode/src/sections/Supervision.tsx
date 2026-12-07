import { Bell, Check, Clock, Gauge, Map as MapIcon, MapPinOff, Truck } from 'lucide-react';
import { Console } from '../components/Console';
import { Phone } from '../components/Phone';
import { Screen } from '../components/Screen';
import { Label, Title } from '../components/ui';
import { CONTACT } from '../content/site';
import { useSite } from '../content/useSite';

// vehicle, icon and colour of the phone alerts, in the order of their words in content/site.ts
const ALERTS = [['RD-204', Gauge, 'bg-warn/20 text-warn-fg'], ['RD-388', MapPinOff, 'bg-route/12 text-route'], ['RD-117', Clock, 'bg-card-2 text-fg']] as const;
const TABS = [MapIcon, Bell, Truck];

export function Supervision() {
  const { supervision, names } = useSite();
  const { phone } = supervision;
  return (
    <section id="supervision" className="full-screen bg-bg-2 px-5 py-20 lg:py-[min(4rem,7svh)]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[4fr_8fr]">
        <div>
          <Label>{supervision.label}</Label>
          <Title>{supervision.title}</Title>
          <p className="reveal mt-4 max-w-md text-muted">{supervision.text}</p>
          <ul className="reveal mt-5 space-y-2.5 text-sm font-medium">
            {supervision.points.map((line) => (
              <li key={line} className="flex items-center gap-2.5"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-route text-route-fg"><Check className="size-3" aria-hidden /></span>{line}</li>
            ))}
          </ul>
          <div className="reveal mt-6"><a href={CONTACT} className="btn bg-accent text-accent-fg">{supervision.button}</a></div>
        </div>

        <div className="reveal relative">
          {/* the monitor leaves room on its left, so the phone only overlaps its frame */}
          <Screen label={supervision.screenLabel} className="mx-auto w-full lg:mr-0 lg:w-[min(calc(100%-9.5rem),calc((100svh-16rem)*1.6))]">
            <Console />
          </Screen>
          <div className="reveal absolute bottom-0 left-0 hidden w-[min(11rem,26svh)] lg:block" aria-hidden>
            <Phone>
              <div className="flex items-baseline justify-between px-3 pt-2 pb-1.5">
                <p className="text-sm font-semibold">{phone.title}</p>
                <p className="text-[0.6rem] text-muted">{phone.day}</p>
              </div>
              <ul className="min-h-0 flex-1 space-y-1.5 bg-bg p-1.5">
                {phone.alerts.map(({ event, time }, i) => {
                  const [id, Icon, tone] = ALERTS[i % ALERTS.length];
                  return (
                    <li key={id} className="notif flex gap-1.5 rounded-xl bg-card p-1.5 text-[0.625rem] leading-snug shadow-sm" style={{ transitionDelay: `${700 + i * 300}ms` }}>
                      <span className={`grid size-6 shrink-0 place-items-center rounded-lg ${tone}`}><Icon className="size-3.5" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="flex justify-between gap-1 font-semibold">{names[id]}<span className="font-normal text-muted">{time}</span></span>
                        <span className="block truncate text-muted">{event}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="grid shrink-0 grid-cols-3 pt-1.5 text-[0.55rem] font-medium text-muted">
                {phone.tabs.map((label, i) => {
                  const Icon = TABS[i % TABS.length];
                  return <span key={label} className={`flex flex-col items-center gap-0.5 ${i === 1 ? 'text-route' : ''}`}><Icon className="size-3.5" />{label}</span>;
                })}
              </div>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
