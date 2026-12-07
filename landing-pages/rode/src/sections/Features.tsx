import { Gauge } from 'lucide-react';
import type { ReactNode } from 'react';
import { StreetMap } from '../components/StreetMap';
import { Badge, Label, Title } from '../components/ui';
import { FLEET } from '../content/site';
import { useSite } from '../content/useSite';

// the height of each day's bar in the report card, Monday first
const BARS = ['h-[55%]', 'h-[75%]', 'h-[65%]', 'h-[90%]', 'h-[82%]', 'h-[38%]', 'h-[22%]'];

function Card({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <article className="reveal float flex flex-col rounded-frame bg-card p-2 lg:flex-row">
      <div className="p-4 lg:w-2/5 lg:shrink-0 lg:self-center">
        <h3 className="display display-m">{title}</h3>
        <p className="mt-2 text-sm text-muted">{text}</p>
      </div>
      <div className="flex h-56 min-w-0 flex-1 flex-col justify-center overflow-clip rounded-card bg-card-2 p-3 lg:h-[min(15rem,27svh)]" aria-hidden>{children}</div>
    </article>
  );
}

export function Features() {
  const { features, names } = useSite();
  const { live, alerts, zones, reports } = features;
  return (
    <section id="fonctions" className="full-screen bg-bg px-5 py-20 lg:py-[min(4rem,7svh)]">
      <div className="mx-auto w-full max-w-6xl">
        <Label>{features.label}</Label>
        <Title>{features.title}</Title>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-[min(2.5rem,4.5svh)] lg:gap-4">
          <Card title={live.title} text={live.text}>
            <ul className="space-y-1.5 text-xs">
              {FLEET.map((v) => (
                <li key={v.id} className="flex items-center gap-2 rounded-lg bg-card px-3 py-[min(0.5rem,0.8svh)]">
                  <span className="flex-1 font-semibold">{names[v.id]}</span>
                  <Badge status={v.status} />
                  <span className="w-14 text-right whitespace-nowrap text-muted">{v.speed} km/h</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title={alerts.title} text={alerts.text}>
            <div className="float flex items-start gap-3 rounded-card bg-card p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-warn/20 text-warn-fg"><Gauge className="size-5" /></span>
              <p className="text-sm font-semibold">{alerts.example.title}<span className="block font-normal text-muted">{alerts.example.text}</span></p>
              <span className="ml-auto text-xs whitespace-nowrap text-muted">{alerts.example.time}</span>
            </div>
          </Card>
          <Card title={zones.title} text={zones.text}>
            <div className="relative -m-3 min-h-0 flex-1">
              <StreetMap zone kind="motorbike" status="alert" name={names['RD-388']} progress={0.92} className="absolute inset-0 size-full" />
              <p className="float absolute bottom-3 left-3 rounded-btn bg-card px-3 py-1.5 text-xs font-semibold">{zones.example}</p>
            </div>
          </Card>
          <Card title={reports.title} text={reports.text}>
            <div className="flex min-h-0 flex-1 items-end justify-between gap-2">
              {reports.days.map((day, i) => (
                <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-2 text-[0.65rem] text-muted">
                  <span className={`bar w-full rounded-md bg-route ${BARS[i % BARS.length]}`} style={{ transitionDelay: `${500 + i * 80}ms` }} />
                  {day}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
