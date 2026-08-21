import { HERO_IMG } from '../data';
import { cx, useInView, useScramble } from '../hooks';
import { ArrowIcon, BurgerIcon, ChiliIcon, FlameIcon } from '../icons';

function PickleDoodle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#7fbf6a" stroke="var(--color-ink)" strokeWidth="3.5" />
      <circle cx="24" cy="24" r="13" fill="#cde8b8" stroke="var(--color-ink)" strokeWidth="2.5" />
      <circle cx="20" cy="20" r="1.8" fill="var(--color-ink)" />
      <circle cx="28" cy="22" r="1.8" fill="var(--color-ink)" />
      <circle cx="23" cy="28" r="1.8" fill="var(--color-ink)" />
    </svg>
  );
}

function CheeseDoodle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 52 44" className={className} style={style} aria-hidden="true">
      <path d="M4 38 46 12l2 26Z" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="20" cy="30" r="3.4" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2.5" />
      <circle cx="33" cy="26" r="2.4" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2.5" />
    </svg>
  );
}

export function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  const l1 = useScramble('СМЭШ-', inView);
  const l2 = useScramble('БУРГЕР', inView, 300);

  return (
    <section id="top" className="relative overflow-hidden dots">
      {/* offset background blocks */}
      <div className="absolute -top-10 -left-16 w-56 h-56 bg-butter border-[3px] border-ink rotate-12 opacity-70 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 -right-24 w-72 h-72 bg-fire border-[3px] border-ink -rotate-6 opacity-[0.16] pointer-events-none" aria-hidden="true" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-16 lg:py-20 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* ------- left: type + ctas + stats ------- */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap gap-2.5 mb-7">
            <span className="inline-flex items-center gap-2 border-[3px] border-ink bg-ink text-butter px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] hs-sm">
              <FlameIcon className="w-3.5 h-3.5 text-fire" />
              Смэш-культура с 2019
            </span>
            <span className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] hs-sm">
              Говядина. Не заморозка
            </span>
          </div>

          <h1 className="font-display font-black uppercase leading-[0.94] tracking-tight text-[15vw] sm:text-7xl lg:text-8xl xl:text-[6.4rem]">
            <span className="block">{l1}</span>
            <span className="block text-outline" style={{ '--stroke': 'var(--color-ink)' } as React.CSSProperties}>
              {l2}
            </span>
            <span className="block text-fire mt-1">
              <span className="relative inline-block">
                с огнём
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 220 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8 Q 22 2 42 7 T 82 7 T 122 7 T 162 7 T 217 6"
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              <FlameIcon className="inline-block w-[0.72em] h-[0.72em] flicker align-baseline" />
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base md:text-lg font-medium leading-relaxed text-ink/75">
            Рубим мраморную говядину каждое утро, кидаем на раскалённую плиту и прижимаем прессом до
            рваной хрустящей корки. 90 секунд — и бургер у вас. Никаких полуфабрикатов: только мясо,
            огонь и соусы собственной варки.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-3 bg-fire text-paper border-[3px] border-ink hs-lg press px-7 py-4 font-display font-extrabold uppercase text-sm md:text-base tracking-wide"
            >
              <BurgerIcon className="w-5 h-5" />
              Смотреть меню
            </a>
            <a
              href="#builder"
              className="inline-flex items-center gap-3 bg-butter border-[3px] border-ink hs-lg press px-7 py-4 font-display font-extrabold uppercase text-sm md:text-base tracking-wide"
            >
              Собрать свой
              <ArrowIcon className="w-5 h-5" />
            </a>
          </div>

          <dl className="mt-10 md:mt-12 border-y-[3px] border-ink grid grid-cols-2 sm:grid-cols-4 divide-x-[3px] divide-ink">
            {[
              { v: '90 сек', l: 'жарим котлету', c: 'text-fire' },
              { v: '4.9★', l: '12 400+ отзывов', c: 'text-tang' },
              { v: '30 мин', l: 'доставка или фри в подарок', c: 'text-pickle' },
              { v: '0', l: 'заморозок и заготовок', c: 'text-cobalt' },
            ].map((s) => (
              <div key={s.l} className="p-4 md:p-5 group hover:bg-butter/50 transition-colors">
                <dt className="sr-only">{s.l}</dt>
                <dd className={cx('font-display font-black text-2xl md:text-3xl leading-none', s.c)}>{s.v}</dd>
                <dd className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60 leading-snug">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ------- right: framed burger ------- */}
        <div className="lg:col-span-5 relative">
          <PickleDoodle className="floaty absolute -left-8 -top-6 w-14 h-14 z-10 hidden md:block" style={{ '--rot': '-8deg' } as React.CSSProperties} />
          <CheeseDoodle className="floaty absolute -right-5 top-1/4 w-16 z-10 hidden md:block" style={{ '--rot': '10deg', animationDelay: '1.2s' } as React.CSSProperties} />
          <span
            className="floaty absolute -left-10 bottom-16 z-10 hidden md:block"
            style={{ '--rot': '24deg', animationDelay: '2s' } as React.CSSProperties}
            aria-hidden="true"
          >
            <ChiliIcon className="w-10 h-10 text-fire" />
          </span>

          <div className="group relative rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
            <div className="border-[4px] border-ink bg-butter p-2.5 md:p-3 hs-xl">
              <div className="relative overflow-hidden border-[3px] border-ink bg-tang">
                <img
                  src={HERO_IMG}
                  alt="Фирменный смэш-бургер «ЖАР» — двойная котлета с тянущимся чеддером"
                  className="w-full aspect-square object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  loading="eager"
                />
                {/* steam */}
                <div className="absolute top-7 left-1/2 -translate-x-1/2 flex gap-3 pointer-events-none" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="steam w-2 h-11 rounded-full bg-paper/75 blur-[2px]"
                      style={{ animationDelay: `${i * 0.55}s` }}
                    />
                  ))}
                </div>
                <span className="absolute top-3 left-3 -rotate-6 bg-paper border-[3px] border-ink px-3 py-1.5 font-display font-extrabold text-sm hs-sm">
                  от 339 ₽
                </span>
                <span className="absolute top-3 right-3 rotate-3 bg-ink text-butter px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                  хит сезона
                </span>
              </div>
              <div className="flex items-center justify-between px-1.5 pt-2.5 pb-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
                  Фирменный ЖАР · 380 г
                </span>
                <span className="inline-flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <FlameIcon key={i} className={cx('w-4 h-4', i === 0 ? 'text-fire' : 'text-ink/25')} />
                  ))}
                </span>
              </div>
            </div>

            {/* rotating circular sticker */}
            <div className="absolute -bottom-9 -left-7 w-28 h-28 md:w-32 md:h-32">
              <svg viewBox="0 0 100 100" className="spin-slow w-full h-full drop-shadow-[3px_3px_0_var(--color-ink)]">
                <circle cx="50" cy="50" r="47" fill="var(--color-fire)" stroke="var(--color-ink)" strokeWidth="3" />
                <defs>
                  <path id="zharcirc" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" fill="none" />
                </defs>
                <text fill="var(--color-paper)" fontFamily="JetBrains Mono, monospace" fontSize="9.2" letterSpacing="2.4" fontWeight="700">
                  <textPath href="#zharcirc">СДЕЛАНО С ОГНЁМ • ЖАР • СМЭШ •</textPath>
                </text>
              </svg>
              <FlameIcon className="absolute inset-0 m-auto w-9 h-9 text-butter" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MarqueeDivider({
  text,
  className,
  flameClass = 'text-fire',
  dur = '20s',
}: {
  text: string;
  className?: string;
  flameClass?: string;
  dur?: string;
}) {
  return (
    <div className={cx('border-y-[3px] border-ink py-3 md:py-4 marquee', className)} aria-hidden="true">
      <div className="marquee-track" style={{ '--dur': dur } as React.CSSProperties}>
        {[0, 1].map((chunk) => (
          <span key={chunk} className="inline-flex items-center">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="inline-flex items-center font-display font-extrabold uppercase text-xl md:text-3xl tracking-tight px-4">
                {text}
                <FlameIcon className={cx('w-6 h-6 md:w-7 md:h-7 mx-5 shrink-0', flameClass)} />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
