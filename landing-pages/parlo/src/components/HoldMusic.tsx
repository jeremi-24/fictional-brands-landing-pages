import { useEffect, useRef, useState } from 'react';
import type { Site } from '../content/site';
import { Icon } from './Icon';

/*
 * Hold music as heard down a phone line: the ringing tone twice, then Greensleeves (a tune in the public domain)
 * on a small music box, squeezed through the narrow band of a telephone. Played by the browser itself: no file, no rights.
 */
const BEAT = 0.42;
/* [note, beats]: the first two phrases of Greensleeves, in A minor */
const TUNE: [number, number][] = [
  [69, 1], [72, 2], [74, 1], [76, 1.5], [77, 0.5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, 0.5], [71, 1], [72, 2], [69, 1],
  [69, 1.5], [68, 0.5], [69, 1], [71, 2], [68, 1], [64, 2], [69, 1], [72, 2], [74, 1], [76, 1.5], [77, 0.5], [76, 1],
  [74, 2], [71, 1], [67, 1.5], [69, 0.5], [71, 1], [72, 1.5], [71, 0.5], [69, 1], [68, 1.5], [66, 0.5], [68, 1], [69, 3],
];
/* one chord root a bar of three beats, under the tune */
const ROOTS = [45, 48, 43, 40, 45, 40, 45, 40, 45, 48, 43, 40, 45, 40, 45];
const LENGTH = TUNE.reduce((sum, [, beats]) => sum + beats, 0) * BEAT;
const pitch = (note: number) => 440 * 2 ** ((note - 69) / 12);

/** Starts the music on its own context; returns how to fade it out. */
function play(ctx: AudioContext) {
  // the telephone: only the band between 300 and 3,400 Hz passes, with a little grit
  const line = ctx.createBiquadFilter();
  line.type = 'bandpass';
  line.frequency.value = 1000;
  line.Q.value = 0.7;
  const grit = ctx.createWaveShaper();
  grit.curve = Float32Array.from({ length: 256 }, (_, i) => Math.tanh(((i - 128) / 128) * 2.2));
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.3);
  line.connect(grit).connect(master).connect(ctx.destination);

  const tone = (type: OscillatorType, frequency: number, at: number, length: number, level: number, attack = 0.01) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(level, at + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(env).connect(line);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };

  const start = ctx.currentTime + 0.1;
  // the ringing tone of a French line, twice: 440 Hz, a second and a half on
  for (const ring of [0, 2.2]) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.frequency.value = 440;
    env.gain.setValueAtTime(0, start + ring);
    env.gain.linearRampToValueAtTime(0.16, start + ring + 0.02);
    env.gain.setValueAtTime(0.16, start + ring + 1.4);
    env.gain.linearRampToValueAtTime(0, start + ring + 1.5);
    osc.connect(env).connect(line);
    osc.start(start + ring);
    osc.stop(start + ring + 1.6);
  }

  const round = (at: number) => {
    let beat = 0;
    for (const [note, beats] of TUNE) {
      // a music box: a bright pluck and its octave, dying away
      tone('triangle', pitch(note), at + beat * BEAT, beats * BEAT + 0.6, 0.22);
      tone('sine', pitch(note + 12), at + beat * BEAT, beats * BEAT * 0.6, 0.06);
      beat += beats;
    }
    ROOTS.forEach((root, bar) => {
      tone('sine', pitch(root + 12), at + bar * 3 * BEAT, 3 * BEAT, 0.07, 0.05);
      tone('sine', pitch(root + 19), at + bar * 3 * BEAT + BEAT, 2 * BEAT, 0.04, 0.05);
    });
  };

  let next = start + 4.4;
  const schedule = () => {
    while (next < ctx.currentTime + 3) {
      round(next);
      next += LENGTH + BEAT * 2;
    }
  };
  schedule();
  const timer = setInterval(schedule, 500);
  return () => {
    clearInterval(timer);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    setTimeout(() => master.disconnect(), 500);
  };
}

/**
 * The hold music Parlo spares your customers. Browsers refuse sound before the visitor does anything,
 * so it starts on the first click, tap or key anywhere on the page; the button stops it and keeps it stopped.
 */
export function HoldMusic({ labels }: { labels: Site['nav']['music'] }) {
  const [on, setOn] = useState(false);
  const context = useRef<AudioContext | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    const first = (event: Event) => {
      // the first press on the button itself is the button's own choice
      if (touched.current || button.current?.contains(event.target as Node)) return;
      touched.current = true;
      setOn(true);
    };
    addEventListener('pointerdown', first, { once: true });
    addEventListener('keydown', first, { once: true });
    return () => {
      removeEventListener('pointerdown', first);
      removeEventListener('keydown', first);
    };
  }, []);

  useEffect(() => {
    if (!on) return;
    const ctx = (context.current ??= new AudioContext());
    void ctx.resume();
    return play(ctx);
  }, [on]);

  return (
    <button
      ref={button}
      type="button"
      onClick={() => {
        touched.current = true;
        setOn((value) => !value);
      }}
      aria-pressed={on}
      title={labels.note}
      className="fixed bottom-5 left-5 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-night py-2.5 pr-4 pl-3 text-sm font-semibold text-cream shadow-xl shadow-night/30 transition-colors hover:bg-teal"
    >
      {on ? (
        <span aria-hidden="true" className="flex h-4 items-center gap-[3px]">
          {[0, -0.3, -0.6].map((delay) => (
            <span key={delay} className="h-full w-[3px] animate-wave rounded-full bg-signal" style={{ animationDelay: `${delay}s` }} />
          ))}
        </span>
      ) : (
        <Icon name="music" className="size-4 text-signal" />
      )}
      {on ? labels.stop : labels.play}
    </button>
  );
}
