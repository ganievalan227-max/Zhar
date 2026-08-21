import { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const SCRAMBLE_CHARS = 'ЖМРШБЗХ#%/×';

/** Scramble-decode text effect. Respects prefers-reduced-motion. */
export function useScramble(text: string, active: boolean, delayMs = 0): string {
  const reduced = usePrefersReducedMotion();
  const [out, setOut] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return text;
    }
    return text
      .split('')
      .map((c) => (c === ' ' || c === '-' ? c : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]))
      .join('');
  });
  useEffect(() => {
    if (reduced) {
      setOut(text);
      return;
    }
    if (!active) return;
    let frame = 0;
    const delayFrames = Math.round(delayMs / 40);
    const id = window.setInterval(() => {
      frame += 1;
      const locked = Math.max(0, Math.floor((frame - delayFrames) / 2));
      if (locked >= text.length) {
        setOut(text);
        window.clearInterval(id);
        return;
      }
      let s = '';
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i];
        if (ch === ' ' || ch === '-') {
          s += ch;
          continue;
        }
        s += i < locked ? ch : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
      setOut(s);
    }, 40);
    return () => window.clearInterval(id);
  }, [text, active, reduced, delayMs]);
  return out;
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

/** Live countdown to local midnight (for the daily combo deal). */
export function useCountdown() {
  const calc = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    const diff = Math.max(0, end.getTime() - now.getTime());
    return {
      h: pad(Math.floor(diff / 3_600_000)),
      m: pad(Math.floor((diff % 3_600_000) / 60_000)),
      s: pad(Math.floor((diff % 60_000) / 1000)),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = window.setInterval(() => setT(calc()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

export const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(' ');
