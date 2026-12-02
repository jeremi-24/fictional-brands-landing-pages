import { useEffect, useRef } from 'react';

export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Writes how far the page has scrolled past an element into its --p, from 0 to 1, once a frame at most.
 * 'through': 0 when it enters at the bottom, 1 when it leaves at the top. 'pin': 0 to 1 while a tall section is pinned.
 * The styles read --p; nothing re-renders. With reduced motion everything stays at its end, 1.
 */
export function useProgress<T extends HTMLElement>(mode: 'through' | 'pin' = 'through', onProgress?: (p: number) => void) {
  const ref = useRef<T>(null);
  const callback = useRef(onProgress);
  callback.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (still()) {
      el.style.setProperty('--p', '1');
      return;
    }
    let frame = 0;
    const paint = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const raw = mode === 'pin' ? -box.top / Math.max(1, box.height - innerHeight) : (innerHeight - box.top) / (innerHeight + box.height);
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty('--p', p.toFixed(4));
      callback.current?.(p);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [mode]);
  return ref;
}
