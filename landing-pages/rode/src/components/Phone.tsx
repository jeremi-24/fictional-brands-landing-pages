import { BatteryFull, SignalHigh } from 'lucide-react';
import type { ReactNode } from 'react';

const button = 'absolute w-[3px] bg-metal';

/** A phone: metal rim, side buttons, status bar, camera pill and home bar around the app screen. */
export function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative flex aspect-[9/19] flex-col rounded-[2rem] border-2 border-metal bg-bezel p-1 shadow-2xl ${className}`}>
      <span className={`${button} top-[17%] -left-[5px] h-[6%] rounded-l-sm`} />
      <span className={`${button} top-[25%] -left-[5px] h-[10%] rounded-l-sm`} />
      <span className={`${button} top-[22%] -right-[5px] h-[13%] rounded-r-sm`} />
      <div className="flex min-h-0 flex-1 flex-col overflow-clip rounded-[1.6rem] bg-card text-fg">
        <div className="relative flex shrink-0 items-center justify-between px-3.5 pt-2 pb-1 text-[0.6rem] font-semibold">
          <span>9:41</span>
          <span className="absolute top-1.5 left-1/2 h-4 w-[30%] -translate-x-1/2 rounded-full bg-bezel" />
          <span className="flex items-center gap-0.5"><SignalHigh className="size-3" /><BatteryFull className="size-3.5" /></span>
        </div>
        {children}
        <span className="mx-auto my-1.5 h-1 w-2/5 shrink-0 rounded-full bg-fg" />
      </div>
    </div>
  );
}
