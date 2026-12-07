// the product as seen on a desktop: the monthly report of the fleet
import { Bell, ChartColumn, Map as MapIcon, Navigation, Route, Search, Truck } from 'lucide-react';
import { BRAND, FLEET } from '../content/site';
import { useSite } from '../content/useSite';

const ICONS = [MapIcon, Truck, Route, Bell, ChartColumn];
const days = ['h-[7em]', 'h-[10em]', 'h-[8.5em]', 'h-[12em]', 'h-[11em]', 'h-[5em]', 'h-[2.5em]', 'h-[8em]', 'h-[11.5em]', 'h-[9.5em]', 'h-[12.5em]', 'h-[10.5em]'];

export function Console() {
  const { supervision, names, hours } = useSite();
  const { menu, title, search, figures, chart, columns } = supervision.report;
  return (
    <div className="flex h-full text-left">
      <div className="w-[11em] shrink-0 bg-band py-[1em] text-band-fg">
        <p className="flex items-center gap-[0.5em] px-[1em] font-semibold"><Navigation className="size-[1.2em] text-accent" />{BRAND}</p>
        <ul className="mt-[1.4em] space-y-[0.2em] px-[0.6em]">
          {menu.map((label, i) => {
            const Icon = ICONS[i % ICONS.length];
            return <li key={label} className={`flex items-center gap-[0.7em] rounded-[0.6em] px-[0.7em] py-[0.6em] ${i === menu.length - 1 ? 'bg-band-fg/15 font-semibold' : 'text-band-fg/60'}`}><Icon className="size-[1.15em]" />{label}</li>;
          })}
        </ul>
      </div>

      <div className="flex min-w-0 flex-1 flex-col bg-bg">
        <div className="flex items-center justify-between bg-card px-[1.2em] py-[0.7em]">
          <p className="text-[1.1em] font-semibold">{title}</p>
          <p className="flex items-center gap-[0.5em] rounded-full bg-card-2 px-[0.9em] py-[0.35em] text-[0.9em] text-muted"><Search className="size-[1.1em]" />{search}</p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-[0.8em] p-[1em]">
          <dl className="grid grid-cols-4 gap-[0.8em]">
            {figures.map(([label, value]) => (
              <div key={label} className="rounded-[0.8em] bg-card px-[1em] py-[0.7em]">
                <dt className="text-[0.85em] text-muted">{label}</dt>
                <dd className="text-[1.7em] leading-tight font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-[0.8em] bg-card px-[1em] pt-[0.7em] pb-[0.8em]">
            <p className="font-semibold">{chart}</p>
            <div className="mt-[0.8em] flex h-[12.5em] items-end gap-[0.9em]">
              {days.map((height, i) => <span key={i} className={`bar flex-1 rounded-[0.3em] ${i === 10 ? 'bg-warn' : 'bg-route'} ${height}`} style={{ transitionDelay: `${400 + i * 60}ms` }} />)}
            </div>
          </div>
          <table className="w-full overflow-clip rounded-[0.9em] bg-card text-[0.9em]">
            <thead className="text-muted">
              <tr>{columns.map((head) => <th key={head} className="border-b border-line px-[1em] py-[0.5em] text-left font-medium">{head}</th>)}</tr>
            </thead>
            <tbody>
              {FLEET.map((v) => (
                <tr key={v.id} className="border-b border-line">
                  {[names[v.id], `${v.km} km`, hours(v.hours), v.stops].map((cell, i) => <td key={i} className="px-[1em] py-[0.45em]">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
