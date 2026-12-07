import { Navigation } from 'lucide-react';
import type { ReactNode } from 'react';
import { BRAND, type Site } from '../content/site';
import { useSite } from '../content/useSite';

export function Logo() {
  return (
    <a href="#accueil" className="flex items-center gap-2.5 text-lg font-bold tracking-tight whitespace-nowrap">
      <span className="grid size-8 place-items-center rounded-[0.55rem] bg-accent text-accent-fg"><Navigation className="size-4" aria-hidden /></span>
      {BRAND}
    </a>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="reveal mb-3 text-sm font-semibold text-route in-[.on-dark]:text-accent lg:mb-2">{children}</p>;
}

export function Title({ children, as: Tag = 'h2', size = 'display-l' }: { children: ReactNode; as?: 'h1' | 'h2'; size?: string }) {
  return <Tag className={`reveal display text-balance ${size}`}>{children}</Tag>;
}

const TONES: Record<keyof Site['statuses'], string> = { moving: 'bg-route/12 text-route', depot: 'bg-route/12 text-route', arrived: 'bg-ok/15 text-ok-fg', stopped: 'bg-warn/20 text-warn-fg', alert: 'bg-warn/20 text-warn-fg' };

/** The state of a vehicle, as a small coloured word. */
export function Badge({ status }: { status: keyof Site['statuses'] }) {
  const { statuses } = useSite();
  return <span className={`rounded-full px-2 py-0.5 text-[0.65rem] font-semibold whitespace-nowrap ${TONES[status]}`}>{statuses[status]}</span>;
}
