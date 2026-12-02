import { useEffect, useRef } from 'react';

/**
 * The ringing tone of a French phone line (440 Hz, twice, then a pause), as heard in the earpiece,
 * for as long as the pointer stays on the opening's picture. Played by the browser: no file.
 * Browsers allow sound only once the visitor has clicked, tapped or pressed a key on the page:
 * the first of those, anywhere, unlocks it; a click on the picture starts it too.
 */
export function useRing() {
  const context = useRef<AudioContext | null>(null);
  const stop = useRef<(() => void) | null>(null);

  useEffect(() => {
    const unlock = () => {
      context.current ??= new AudioContext();
      void context.current.resume();
    };
    addEventListener('pointerdown', unlock, { once: true });
    addEventListener('keydown', unlock, { once: true });
    return () => {
      removeEventListener('pointerdown', unlock);
      removeEventListener('keydown', unlock);
      stop.current?.();
    };
  }, []);

  const start = () => {
    const ctx = (context.current ??= new AudioContext());
    // a click while it already rings, silently, is what lets the browser play it
    void ctx.resume();
    if (stop.current) return;
    // the telephone: only the band of a phone line passes, 300 to 3,400 Hz, which leaves the 440 Hz whole
    const low = ctx.createBiquadFilter();
    low.type = 'highpass';
    low.frequency.value = 300;
    const high = ctx.createBiquadFilter();
    high.type = 'lowpass';
    high.frequency.value = 3400;
    const master = ctx.createGain();
    master.gain.value = 1;
    low.connect(high).connect(master).connect(ctx.destination);

    const ring = (at: number) => {
      const tone = ctx.createOscillator();
      const level = ctx.createGain();
      tone.frequency.value = 440;
      level.gain.setValueAtTime(0, at);
      level.gain.linearRampToValueAtTime(0.4, at + 0.02);
      level.gain.setValueAtTime(0.4, at + 1.4);
      level.gain.linearRampToValueAtTime(0, at + 1.5);
      tone.connect(level).connect(low);
      tone.start(at);
      tone.stop(at + 1.6);
    };
    let next = ctx.currentTime + 0.05;
    const schedule = () => {
      while (next < ctx.currentTime + 1.5) {
        ring(next);
        ring(next + 2.2);
        next += 5.2;
      }
    };
    schedule();
    const timer = setInterval(schedule, 400);
    stop.current = () => {
      clearInterval(timer);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      setTimeout(() => master.disconnect(), 300);
      stop.current = null;
    };
  };

  return { start, stop: () => stop.current?.() };
}
