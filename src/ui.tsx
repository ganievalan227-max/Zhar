import type { CSSProperties, ReactNode } from 'react';
import { cx, useInView } from './hooks';
import { ChiliIcon, FlameIcon, StarIcon } from './icons';

export function Reveal({
  children,
  className,
  delay = 0,
  dir = 'up',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  dir?: 'up' | 'left';
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cx(dir === 'left' ? 'reveal-left' : 'reveal', inView && 'is-in', className)}
    >
      {children}
    </div>
  );
}

export function SectionHead({
  kicker,
  title,
  note,
  light = false,
}: {
  kicker: string;
  title: string;
  note?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="min-w-0">
          <span
            className={cx(
              'inline-flex items-center gap-2 border-[3px] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em]',
              light ? 'border-butter text-butter' : 'border-ink bg-butter text-ink',
            )}
          >
            <FlameIcon className="w-3.5 h-3.5 shrink-0" />
            {kicker}
          </span>
          <h2
            className={cx(
              'mt-5 font-display font-black uppercase leading-[0.98] tracking-tight text-3xl sm:text-4xl md:text-6xl',
              light ? 'text-paper' : 'text-ink',
            )}
          >
            <span className="mask-line">
              <span>{title}</span>
            </span>
          </h2>
        </div>
        {note && (
          <p
            className={cx(
              'max-w-sm text-sm md:text-base font-medium leading-relaxed',
              light ? 'text-paper/75' : 'text-ink/70',
            )}
          >
            {note}
          </p>
        )}
      </div>
    </Reveal>
  );
}

export function ChiliRow({ level }: { level: number }) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      title={level === 0 ? 'Не острый' : `Острота ${level} из 3`}
      aria-label={`Острота ${level} из 3`}
    >
      {[0, 1, 2].map((i) => (
        <ChiliIcon key={i} className={cx('w-4 h-4', i < level ? 'text-fire' : 'text-ink/15')} />
      ))}
    </span>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} из 5 звёзд`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} filled={i < value} className={cx('w-4 h-4', i < value ? 'text-tang' : 'text-ink/25')} />
      ))}
    </span>
  );
}

/** Inline hard-shadow style helper (sets the shadow color variable). */
export const shadowColor = (color: string): CSSProperties =>
  ({ '--shc': color }) as CSSProperties;
