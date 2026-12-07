import { Motorbike, Search, Truck, Van } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { StreetMap } from '../components/StreetMap';
import { Label, Title } from '../components/ui';
import { VEHICLES } from '../content/site';
import { useSite } from '../content/useSite';
import { findVehicle } from '../logic';

const ICONS = { truck: Truck, van: Van, motorbike: Motorbike };

export function Tracking() {
  const { tracking, statuses, names } = useSite();
  const [input, setInput] = useState('');
  // only the number is kept, so the words follow a change of language
  const [id, setId] = useState<(typeof VEHICLES)[number]['id']>(VEHICLES[0].id);
  const [summary, setSummary] = useState(false);
  const [missing, setMissing] = useState(false);

  const vehicle = VEHICLES.find((v) => v.id === id)!;
  const trip = tracking.trips[id];
  const locate = (value: string) => {
    const found = findVehicle(VEHICLES, value);
    setMissing(!found);
    if (found) setId(found.id);
  };
  const submit = (event: FormEvent) => { event.preventDefault(); locate(input); };

  const { fields } = tracking;
  const status = statuses[vehicle.status];
  // the first figure is shown large, the others in a list
  const [big, unit, bigLabel] = summary ? [vehicle.distance, 'km', fields.distance] : [vehicle.speed, 'km/h', fields.speed];
  const rows = summary
    ? [[fields.driveTime, trip.driveTime], [fields.stops, String(vehicle.stops)], [fields.leftFrom, trip.from], [fields.zone, trip.zone], [fields.status, status]]
    : [[fields.eta, trip.eta], [fields.to, trip.to], [fields.from, trip.from], [fields.zone, trip.zone], [fields.status, status]];
  const Vehicle = ICONS[vehicle.kind];

  return (
    <section id="suivi" className="full-screen bg-bg px-5 py-20 lg:py-[min(4rem,7svh)]">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_26rem]">
          <div>
            <Label>{tracking.label}</Label>
            <Title>{tracking.title}</Title>
            <p className="reveal mt-2 max-w-md text-sm text-muted">{tracking.text}</p>
          </div>
          <div>
            <form onSubmit={submit} className="float flex items-center gap-2.5 rounded-btn bg-card p-1.5 pl-4 focus-within:ring-2 focus-within:ring-route">
              <Search className="size-4 shrink-0 text-muted" aria-hidden />
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder={tracking.placeholder(VEHICLES[0].id)} aria-label={tracking.input} aria-describedby="locate-error" autoComplete="off" className="min-h-10 w-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
              <button type="submit" className="btn min-h-10 bg-accent text-accent-fg">{tracking.button}</button>
            </form>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
              {tracking.examples}
              {VEHICLES.map((v) => (
                <button key={v.id} type="button" aria-pressed={v.id === vehicle.id} onClick={() => { setInput(v.id); locate(v.id); }} className="cursor-pointer rounded-btn bg-card-2 px-3 py-1 font-semibold text-fg hover:brightness-110 aria-pressed:bg-fg aria-pressed:text-bg">{v.id}</button>
              ))}
            </p>
            <p id="locate-error" role="alert" className="min-h-5 text-sm font-medium text-warn-fg">{missing ? tracking.notFound(VEHICLES[0].id) : ''}</p>
          </div>
        </div>

        <div className="reveal float relative mt-3 overflow-clip rounded-frame bg-card">
          <StreetMap kind={vehicle.kind} status={vehicle.status} name={names[id]} progress={vehicle.progress} stops={vehicle.stops} label={tracking.mapLabel(names[id])} className="block h-80 w-full lg:h-[min(28rem,52svh)]" />
          <div className="bg-card p-4 lg:absolute lg:inset-y-2.5 lg:right-2.5 lg:flex lg:w-80 lg:flex-col lg:justify-between lg:rounded-card lg:p-3 lg:shadow-(--float)">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-card-2" aria-hidden><Vehicle className="size-5" /></span>
              <p className="text-sm leading-tight font-semibold">{names[id]}<span className="block text-xs font-normal text-muted">{vehicle.id}</span></p>
            </div>
            <div className="mt-3 flex rounded-btn bg-card-2 p-0.5 text-xs font-semibold lg:mt-0">
              {tracking.tabs.map((label, i) => (
                <button key={label} type="button" aria-pressed={summary === !!i} onClick={() => setSummary(!!i)} className="flex-1 cursor-pointer rounded-btn px-2 py-1 text-muted aria-pressed:bg-card aria-pressed:text-fg aria-pressed:shadow-sm">{label}</button>
              ))}
            </div>
            <div aria-live="polite">
              <p className="mt-3 flex items-baseline gap-2 lg:mt-0">
                <span className="display text-[length:calc(var(--display-scale)*min(2.75rem,6svh))] text-route">{big}</span>
                <span className="text-sm font-semibold">{unit}</span>
                <span className="ml-auto text-xs text-muted">{bigLabel}</span>
              </p>
              <dl className="mt-1 text-[0.8125rem]">
                {rows.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-3 border-t border-line py-2.5 lg:py-[min(0.45rem,0.7svh)]">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
