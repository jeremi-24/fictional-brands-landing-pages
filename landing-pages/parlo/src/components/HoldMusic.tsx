import { useEffect, useRef, useState } from 'react';
import type { Site } from '../content/site';
import { Icon } from './Icon';

/* a slow lounge tune in four bars, played by the browser itself: no file, no rights to clear */
const BAR = 2.6; // seconds a bar lasts: about 92 beats a minute
const BEAT = BAR / 4;
const CHORDS = [
  [60, 64, 67, 71], // C major 7
  [57, 60, 64, 67], // A minor 7
  [62, 65, 69, 72], // D minor 7
  [55, 59, 62, 65], // G 7
];
const BASS = [36, 33, 38, 31];
/* [bar, beat, note, length in beats] */
const TUNE = [
  [0, 0, 76, 1.5], [0, 1.5, 74, 0.5], [0, 2, 72, 2],
  [1, 0, 72, 1], [1, 1, 69, 1], [1, 2, 71, 2],
  [2, 0, 74, 1.5], [2, 1.5, 72, 0.5], [2, 2, 69, 2],
  [3, 0, 71, 1], [3, 1, 67, 1], [3, 2, 65, 1], [3, 3, 67, 1],
];
const pitch = (note: number) => 440 * 2 ** ((note - 69) / 12);

/** Starts the hold music on its own context; returns how to fade it out. */
function play(ctx: AudioContext) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 1.2);
  // a small echo, as in a lift
  const echo = ctx.createDelay();
  echo.delayTime.value = 0.33;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.28;
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 2200;
  master.connect(ctx.destination);
  master.connect(echo).connect(tone).connect(feedback).connect(echo);
  tone.connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
  noise.getChannelData(0).forEach((_, i, data) => (data[i] = Math.random() * 2 - 1));

  const voice = (type: OscillatorType, note: number, at: number, length: number, level: number, attack = 0.02) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = pitch(note);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(level, at + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(env).connect(master);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const shaker = (at: number, level: number) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const high = ctx.createBiquadFilter();
    high.type = 'highpass';
    high.frequency.value = 7000;
    const env = ctx.createGain();
    env.gain.value = level;
    src.connect(high).connect(env).connect(master);
    src.start(at);
  };
  const bar = (index: number, at: number) => {
    CHORDS[index].forEach((note) => {
      voice('sine', note, at, BAR, 0.035, 0.4);
      voice('triangle', note + 12, at, BAR * 0.9, 0.008, 0.5);
    });
    voice('triangle', BASS[index], at, BEAT * 1.5, 0.12);
    voice('triangle', BASS[index] + 7, at + BEAT * 2, BEAT * 1.5, 0.09);
    TUNE.filter(([b]) => b === index).forEach(([, beat, note, length]) => voice('sine', note, at + beat * BEAT, length * BEAT, 0.07));
    for (let eighth = 0; eighth < 8; eighth++) shaker(at + (eighth * BEAT) / 2, eighth % 2 ? 0.05 : 0.02);
  };

  let next = ctx.currentTime + 0.1;
  let count = 0;
  const schedule = () => {
    while (next < ctx.currentTime + 1.5) {
      bar(count % CHORDS.length, next);
      next += BAR;
      count += 1;
    }
  };
  schedule();
  const timer = setInterval(schedule, 300);
  return () => {
    clearInterval(timer);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    setTimeout(() => master.disconnect(), 500);
  };
}

/** The hold music Parlo spares your customers, to hear once, on a click; it never starts by itself. */
export function HoldMusic({ labels }: { labels: Site['nav']['music'] }) {
  const [on, setOn] = useState(false);
  const context = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!on) return;
    const ctx = (context.current ??= new AudioContext());
    void ctx.resume();
    return play(ctx);
  }, [on]);
  return (
    <button
      type="button"
      onClick={() => setOn((value) => !value)}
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
