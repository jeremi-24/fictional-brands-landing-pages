import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import type { Site } from '../content/site';
import { Icon } from './Icon';
import { Mark } from './Mark';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Types the examples one after another, a letter at a time, then erases them. */
function useExample(examples: string[], paused: boolean) {
  const [text, setText] = useState(still() ? examples[0] : '');
  useEffect(() => {
    if (paused || still()) return;
    let index = 0;
    let char = 0;
    let erasing = false;
    let timer = 0;
    const step = () => {
      const full = examples[index];
      if (!erasing && char < full.length) char += 1;
      else if (!erasing) {
        erasing = true;
        timer = window.setTimeout(step, 2200);
        return;
      } else if (char > 0) char -= 2;
      else {
        erasing = false;
        index = (index + 1) % examples.length;
      }
      setText(full.slice(0, Math.max(0, char)));
      timer = window.setTimeout(step, erasing ? 14 : 38);
    };
    timer = window.setTimeout(step, 600);
    return () => clearTimeout(timer);
  }, [examples, paused]);
  return text;
}

/** A list to pick from, drawn by the page rather than the system: opens above (the frame would cut it below), closes on a pick, a click away or Escape. */
function Choice({ label, options }: { label: string; options: string[] }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(0);
  const [hover, setHover] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => !box.current?.contains(event.target as Node) && setOpen(false);
    addEventListener('pointerdown', away);
    return () => removeEventListener('pointerdown', away);
  }, [open]);
  const pick = (i: number) => {
    setPicked(i);
    setOpen(false);
  };
  const keys = (event: KeyboardEvent) => {
    if (event.key === 'Escape') return setOpen(false);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) return setOpen(true);
      setHover((h) => (h + (event.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length);
    }
    if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      pick(hover);
    }
  };
  return (
    <div ref={box} className="relative" onKeyDown={keys}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label} : ${options[picked]}`}
        onClick={() => {
          setHover(picked);
          setOpen((o) => !o);
        }}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-night/12 bg-white py-2 pr-3 pl-4 text-sm font-medium text-night transition-colors hover:border-night/30"
      >
        {options[picked]}
        <Icon name="chevron-down" className={`size-4 text-night/60 transition-transform duration-300 ${open ? '' : 'rotate-180'}`} />
      </button>
      <ul
        role="listbox"
        aria-label={label}
        className={`absolute bottom-full left-0 z-20 mb-2 min-w-56 origin-bottom rounded-2xl border border-night/10 bg-paper p-1.5 shadow-xl shadow-night/20 transition-[opacity,scale] duration-200 ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        {options.map((option, i) => (
          <li
            key={option}
            role="option"
            aria-selected={i === picked}
            onPointerEnter={() => setHover(i)}
            onClick={() => pick(i)}
            className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-night ${i === hover ? 'bg-cream' : ''}`}
          >
            {option}
            {i === picked && <Icon name="check" className="size-4 text-signal-deep" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The brief you give Parlo: who to call and what to say, from which list, with which voice.
 * It answers on the page only; nothing is sent anywhere.
 */
export function Brief({ brief }: { brief: Site['hero']['brief'] }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const [voice, setVoice] = useState(0);
  const [attached, setAttached] = useState(false);
  const [state, setState] = useState<'idle' | 'empty' | 'sent'>('idle');
  const field = useRef<HTMLTextAreaElement>(null);
  const example = useExample(brief.examples, focused || value !== '');

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // shortcut: no call is placed, this page has no server; the form only shows what would happen
    if (!value.trim()) {
      setState('empty');
      field.current?.focus();
    } else setState('sent');
  };

  return (
    <form onSubmit={send} noValidate className="w-[min(780px,100%)] rounded-[28px] border border-white/60 bg-paper/95 p-4 text-left shadow-2xl shadow-night/25 sm:p-5">
      <label className="flex items-start gap-3">
        <Mark className="mt-0.5 size-7 shrink-0" />
        <span className="sr-only">{brief.label}</span>
        <textarea
          ref={field}
          rows={2}
          value={value}
          placeholder={example || brief.label}
          onChange={(event) => {
            setValue(event.target.value);
            setState('idle');
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-invalid={state === 'empty'}
          aria-describedby="brief-status"
          className="min-h-14 w-full resize-none bg-transparent text-lg leading-snug font-medium text-night outline-none placeholder:text-night/45"
        />
      </label>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Choice label={brief.source} options={brief.sources} />

        <span className="ml-auto flex flex-wrap items-center gap-2">
          {attached ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-cream py-1.5 pr-1.5 pl-4 text-sm font-medium text-night">
              <Icon name="file-text" className="size-4 text-signal-deep" />
              {brief.file}
              <button type="button" aria-label={`${brief.remove} ${brief.file}`} onClick={() => setAttached(false)} className="grid size-6 cursor-pointer place-items-center rounded-full hover:bg-night/10">
                <Icon name="x" className="size-3.5" />
              </button>
            </span>
          ) : (
            <button type="button" onClick={() => setAttached(true)} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-night/12 bg-white px-4 py-2 text-sm font-medium text-night transition-colors hover:border-night/30">
              <Icon name="paperclip" />
              {brief.attach}
            </button>
          )}
          <button
            type="button"
            onClick={() => setVoice((v) => (v + 1) % brief.voices.length)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-night/12 bg-white px-4 py-2 text-sm font-medium text-night transition-colors hover:border-night/30"
          >
            <Icon name="mic" />
            {brief.voice} {brief.voices[voice]}
          </button>
          <button type="submit" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teal active:translate-y-px">
            <Icon name="phone" />
            {brief.send}
          </button>
        </span>
      </div>

      <p id="brief-status" role="status" className="min-h-0 text-sm font-medium empty:hidden">
        {state === 'empty' && <span className="mt-3 block text-signal-deep">{brief.empty}</span>}
        {state === 'sent' && (
          <span className="mt-3 block text-teal">
            {brief.sent}{' '}
            <a href="#demo" className="underline underline-offset-2 hover:text-night">
              {brief.sentLink}
            </a>
            .
          </span>
        )}
      </p>
    </form>
  );
}
