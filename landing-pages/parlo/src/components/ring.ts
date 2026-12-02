import { useEffect, useRef } from 'react';

/**
 * The ringing tone of a French phone line (440 Hz, twice, then a pause), as heard in the earpiece,
 * for as long as the pointer stays on the opening's picture. Played by the browser: no file.
 * Browsers allow sound only once the visitor has clicked or pressed a key somewhere on the page.
 */
export function useRing() {
  const context = useRef<AudioContext | null>(null);
  const stop = useRef<(() => void) | null>(null);

  const start = () => {
    if (stop.current) return;
    const ctx = (context.current ??= new AudioContext());
    void ctx.resume();
    // the telephone: only the narrow band of a phone line passes
    const line = ctx.createBiquadFilter();
    line.type = 'bandpass';
    line.frequency.value = 1000;
    line.Q.value = 0.7;
    const master = ctx.createGain();
    master.gain.value = 0.5;
    line.connect(master).connect(ctx.destination);

    const ring = (at: number) => {
      const tone = ctx.createOscillator();
      const level = ctx.createGain();
      tone.frequency.value = 440;
      level.gain.setValueAtTime(0, at);
      level.gain.linearRampToValueAtTime(0.18, at + 0.02);
      level.gain.setValueAtTime(0.18, at + 1.4);
      level.gain.linearRampToValueAtTime(0, at + 1.5);
      tone.connect(level).connect(line);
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

  useEffect(() => () => stop.current?.(), []);
  return { start, stop: () => stop.current?.() };
}
