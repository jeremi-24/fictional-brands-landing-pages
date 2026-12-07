// a drawn town, so the page needs no map service, key or picture
import { Motorbike, Truck, Van } from 'lucide-react';
import type { Site } from '../content/site';
import { useSite } from '../content/useSite';

const ROUTE = 'M70 372 V300 H168 V222 L214 196 H280 V122 H352';
// where the map words of content/site.ts are written, in the same order
const STREETS = [[82, 90], [190, 316], [318, 262], [20, 190]];
// stops already made: on the first stretch of the route, behind every vehicle, with where their tag goes
const STOPS = [{ x: 70, y: 336, tag: [50, 0] }, { x: 120, y: 300, tag: [0, -22] }];

const ICONS = { truck: Truck, van: Van, motorbike: Motorbike };
// the marker's colour by state, and the colour of the icon on it
const TONES = { moving: ['route', 'route-fg'], depot: ['route', 'route-fg'], arrived: ['ok', 'card'], stopped: ['warn', 'bezel'], alert: ['warn', 'bezel'] } as const;

/* a white name tag centred on x, y; its width follows the length of the words */
function Tag({ x = 0, y = 0, text }: { x?: number; y?: number; text: string }) {
  const width = text.length * 6.2 + 14;
  return (
    <g transform={`translate(${x} ${y})`} fontSize="11" fontWeight="600" textAnchor="middle">
      <rect x={-width / 2} y="-10" width={width} height="20" rx="6" fill="var(--color-card)" stroke="var(--color-line)" />
      <text y="4" fill="var(--color-fg)">{text}</text>
    </g>
  );
}

// drawn well past the 400 square, so a wide or tall frame shows more town instead of cutting the trip
const BLOCKS = Array.from({ length: 24 * 12 }, (_, i) => ({
  x: ((i % 24) - 8) * 52 - 4 + ((i * 7) % 9),
  y: (Math.floor(i / 24) - 2) * 52 - 4 + ((i * 11) % 7),
  width: 30 + ((i * 13) % 15),
  height: 28 + ((i * 5) % 17),
}));

const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

type Props = { kind: keyof typeof ICONS; status: keyof Site['statuses']; name: string; progress: number; stops?: number; zone?: boolean; label?: string; className?: string };

export function StreetMap({ kind, status, name, progress, stops = 0, zone = false, label, className = '' }: Props) {
  const { map } = useSite();
  const Vehicle = ICONS[kind];
  const [tone, ink] = TONES[status];
  const drive = status === 'moving' && !calm && progress < 1;
  const end = drive ? Math.min(progress + 0.35, 1) : progress;
  return (
    <svg viewBox="30 50 360 350" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label ?? map.label} className={className}>
      <rect x="-600" y="-300" width="1600" height="1000" fill="var(--color-map)" />
      {BLOCKS.map((block, i) => <rect key={i} {...block} rx="4" fill="var(--color-map-block)" />)}
      <path d="M292 232 l86 -16 14 78 -74 30 z" fill="var(--color-map-park)" />
      <g stroke="var(--color-map-road)" strokeWidth="11" fill="none">
        <path d="M-600 -10 H1000 M-600 96 H1000 M-600 300 H1000 M-600 408 H1000 M-244 -300 V700 M-140 -300 V700 M-36 -300 V700 M70 -300 V700 M168 -300 V700 M280 -300 V700 M436 -300 V700 M540 -300 V700 M644 -300 V700 M-600 275 L1000 108" />
      </g>
      <path d="M-600 262 H-10 L120 224 L410 262 H1000" stroke="var(--color-map-main)" strokeWidth="12" fill="none" />
      <g fill="var(--color-muted)" fontSize="10" opacity="0.85">
        {map.streets.map((name, i) => <text key={name} x={STREETS[i]?.[0]} y={STREETS[i]?.[1]}>{name}</text>)}
      </g>
      {zone && <circle cx="214" cy="196" r="96" fill="var(--color-route)" fillOpacity="0.1" stroke="var(--color-route)" strokeWidth="2.5" strokeDasharray="7 7" />}
      <path d="M-600 372 H70" stroke="var(--color-route)" strokeWidth="5" strokeDasharray="9 9" fill="none" />
      <path d={ROUTE} stroke="var(--color-route)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="352" cy="122" r="7" fill="var(--color-card)" stroke="var(--color-route)" strokeWidth="4" />
      {STOPS.slice(0, stops).map(({ x, y, tag }, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="6" fill="var(--color-card)" stroke="var(--color-route)" strokeWidth="3.5" />
          <Tag x={tag[0]} y={tag[1]} text={map.stops[i]!} />
        </g>
      ))}
      <g key={`${kind}-${progress}-${drive}`}>
        {drive && <circle r="23" fill="var(--color-route)" fillOpacity="0.22" />}
        <circle r="15" fill={`var(--color-${tone})`} stroke="var(--color-card)" strokeWidth="3" />
        <Vehicle x={-9} y={-9} size={18} color={`var(--color-${ink})`} aria-hidden />
        <Tag y={-31} text={name} />
        <animateMotion path={ROUTE} calcMode="linear" keyTimes="0;1" keyPoints={`${progress};${end}`} dur={drive ? '14s' : '1s'} repeatCount={drive ? 'indefinite' : '1'} fill="freeze" />
      </g>
    </svg>
  );
}
