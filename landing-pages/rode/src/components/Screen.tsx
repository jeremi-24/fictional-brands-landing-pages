import type { ReactNode } from 'react';

/** A desktop monitor. Its content is sized in em, so the whole interface scales with the screen. */
export function Screen({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={label} className={className}>
      <div className="float rounded-card bg-bezel p-1.5 ring-1 ring-metal/30 sm:p-2.5">
        <div className="@container aspect-[16/10] overflow-clip rounded-lg bg-card text-fg">
          <div className="h-full text-[length:1.55cqw] leading-normal" aria-hidden>{children}</div>
        </div>
      </div>
      <div className="mx-auto h-5 w-[11%] bg-linear-to-b from-metal/50 to-metal sm:h-7" aria-hidden />
      <div className="mx-auto h-1.5 w-[28%] rounded-full bg-metal" aria-hidden />
    </div>
  );
}
