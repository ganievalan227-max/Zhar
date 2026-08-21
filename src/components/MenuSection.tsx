import { useState } from 'react';
import type { CSSProperties } from 'react';
import { fmt, useCart } from '../cart';
import {
  BUILDER_BASE,
  BUILDER_BUNS,
  BUILDER_CHEESES,
  BUILDER_PATTIES,
  BUILDER_SAUCES,
  MENU,
} from '../data';
import type { Cat, MenuItem } from '../data';
import { cx } from '../hooks';
import { ArrowIcon, CheckIcon, PlusIcon } from '../icons';
import { ChiliRow, Reveal, SectionHead } from '../ui';

type Tab = 'all' | Cat;

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Всё' },
  { id: 'burgers', label: 'Бургеры' },
  { id: 'snacks', label: 'Снэки' },
  { id: 'drinks', label: 'Напитки' },
];

function MenuCard({ item, delay }: { item: MenuItem; delay: number }) {
  const { add, toast } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add({ name: item.name, price: item.price, img: item.img, note: `${item.weight} · ${item.kcal} ккал` });
    toast(`${item.name} — в корзине`);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <Reveal delay={delay} className="h-full">
      <article className="group h-full flex flex-col border-[3px] border-ink bg-paper hs-lg press">
        <div className="relative border-b-[3px] border-ink overflow-hidden bg-butter aspect-[5/4]">
          <img
            src={item.img}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          {item.badge && (
            <span className="absolute top-3 left-3 -rotate-3 bg-fire text-paper border-[3px] border-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] hs-sm">
              {item.badge}
            </span>
          )}
          <span className="absolute bottom-3 right-3 rotate-2 bg-ink text-butter px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
            № {item.id.toUpperCase()}
          </span>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display font-extrabold text-lg uppercase leading-tight">{item.name}</h3>
            <span className="mt-1 shrink-0">
              <ChiliRow level={item.spice} />
            </span>
          </div>
          <p className="mt-2 text-sm font-medium leading-relaxed text-ink/65 flex-1">{item.desc}</p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
            {item.weight} · {item.kcal} ккал
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="font-display font-black text-2xl tabular-nums">{fmt(item.price)}</span>
            <button
              type="button"
              onClick={onAdd}
              className={cx(
                'inline-flex items-center gap-2 border-[3px] border-ink hs-sm press px-4 py-2.5 font-display font-bold text-xs uppercase tracking-wide',
                added ? 'bg-pickle text-paper' : 'bg-fire text-paper',
              )}
              aria-label={`Добавить ${item.name} в корзину`}
            >
              {added ? <CheckIcon className="w-4 h-4" /> : <PlusIcon className="w-4 h-4" />}
              {added ? 'Готово' : 'В корзину'}
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function MenuSection() {
  const [tab, setTab] = useState<Tab>('all');
  const items = tab === 'all' ? MENU : MENU.filter((m) => m.cat === tab);

  return (
    <section id="menu" className="relative bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          kicker="Позиции 01–08"
          title="Тяжёлое меню"
          note="Всё жарится после заказа, ничего не ждёт под лампой. Если позиции нет — значит, закончилось мясо. Такое бывает. Редко."
        />

        <Reveal className="flex flex-wrap gap-2.5 mb-10">
          {TABS.map((t) => {
            const count = t.id === 'all' ? MENU.length : MENU.filter((m) => m.cat === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cx(
                  'inline-flex items-center gap-2 border-[3px] border-ink hs-sm press px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em]',
                  tab === t.id ? 'bg-ink text-butter' : 'bg-paper hover:bg-butter',
                )}
                aria-pressed={tab === t.id}
              >
                {t.label}
                <span className={cx('px-1.5 py-0.5 text-[10px] border-2', tab === t.id ? 'border-butter text-butter' : 'border-ink')}>
                  {count}
                </span>
              </button>
            );
          })}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((item, i) => (
            <MenuCard key={item.id} item={item} delay={(i % 3) * 70} />
          ))}
        </div>

        <Reveal className="mt-12" delay={80}>
          <a
            href="#builder"
            className="group flex flex-wrap items-center justify-between gap-4 border-[4px] border-ink bg-butter hs-lg press px-6 md:px-8 py-5"
          >
            <span className="font-display font-extrabold text-lg md:text-2xl uppercase leading-snug">
              Не можете выбрать? Соберите бургер сами —
              <span className="text-fire"> от 199 ₽</span>
            </span>
            <span className="grid place-items-center w-12 h-12 bg-ink text-butter group-hover:translate-x-1.5 transition-transform">
              <ArrowIcon className="w-6 h-6" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= builder ================= */

const gstyle = (y: number): CSSProperties => ({
  transform: `translateY(${y}px)`,
  transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
});

function BurgerStack({
  bunColor,
  pattyCount,
  cheeseCount,
  sauceColor,
}: {
  bunColor: string;
  pattyCount: number;
  cheeseCount: number;
  sauceColor: string;
}) {
  let cur = 246; // top of the bottom bun
  const pattyYs: number[] = [];
  for (let i = 0; i < pattyCount; i += 1) {
    cur -= 26;
    pattyYs.push(cur);
  }
  const cheeseYs: number[] = [];
  for (let i = 0; i < cheeseCount; i += 1) {
    cur -= 18;
    cheeseYs.push(cur);
  }
  cur -= 20;
  const lettuceY = cur;
  cur -= 58;
  const topY = cur;

  return (
    <svg viewBox="0 0 320 300" className="w-full max-w-sm mx-auto" aria-hidden="true">
      <ellipse cx="160" cy="293" rx="118" ry="5.5" fill="rgba(27,23,18,0.16)" />

      {/* bottom bun */}
      <g style={gstyle(258)}>
        <rect x="52" y="0" width="216" height="34" rx="15" fill={bunColor} stroke="var(--color-ink)" strokeWidth="5" />
      </g>

      {/* sauce */}
      <g style={gstyle(246)}>
        <rect x="60" y="1" width="200" height="11" rx="5.5" fill={sauceColor} stroke="var(--color-ink)" strokeWidth="4" />
      </g>

      {/* patties */}
      {pattyYs.map((y, i) => (
        <g key={`p${i}`} style={gstyle(y)}>
          <rect x="42" y="0" width="236" height="26" rx="13" fill="#6b3b1f" stroke="var(--color-ink)" strokeWidth="5" />
          <circle cx="100" cy="13" r="3" fill="#8a4f2b" />
          <circle cx="160" cy="13" r="3" fill="#8a4f2b" />
          <circle cx="220" cy="13" r="3" fill="#8a4f2b" />
        </g>
      ))}

      {/* cheese */}
      {cheeseYs.map((y, i) => (
        <g key={`c${i}`} style={gstyle(y)}>
          <path
            d="M40 0 h240 v8 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 Z"
            fill="#f5a623"
            stroke="var(--color-ink)"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* lettuce */}
      <g style={gstyle(lettuceY)}>
        <path
          d="M44 18 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 v4 H44 Z"
          fill="#4f9e5c"
          stroke="var(--color-ink)"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </g>

      {/* top bun */}
      <g style={gstyle(topY)}>
        <path
          d="M52 58 V30 C52 -6 268 -6 268 30 V58 Z"
          fill={bunColor}
          stroke="var(--color-ink)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <ellipse cx="110" cy="24" rx="5" ry="3.2" fill="#fdf3d7" stroke="var(--color-ink)" strokeWidth="2.2" />
        <ellipse cx="160" cy="16" rx="5" ry="3.2" fill="#fdf3d7" stroke="var(--color-ink)" strokeWidth="2.2" />
        <ellipse cx="210" cy="24" rx="5" ry="3.2" fill="#fdf3d7" stroke="var(--color-ink)" strokeWidth="2.2" />
        <ellipse cx="135" cy="38" rx="5" ry="3.2" fill="#fdf3d7" stroke="var(--color-ink)" strokeWidth="2.2" />
        <ellipse cx="185" cy="38" rx="5" ry="3.2" fill="#fdf3d7" stroke="var(--color-ink)" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export function BuilderSection() {
  const { add, toast } = useCart();
  const [bunId, setBunId] = useState('brioche');
  const [pattyId, setPattyId] = useState('p2');
  const [cheeseId, setCheeseId] = useState('one');
  const [sauceId, setSauceId] = useState('fire');
  const [added, setAdded] = useState(false);

  const bun = BUILDER_BUNS.find((b) => b.id === bunId) ?? BUILDER_BUNS[0];
  const patty = BUILDER_PATTIES.find((p) => p.id === pattyId) ?? BUILDER_PATTIES[0];
  const cheese = BUILDER_CHEESES.find((c) => c.id === cheeseId) ?? BUILDER_CHEESES[0];
  const sauce = BUILDER_SAUCES.find((s) => s.id === sauceId) ?? BUILDER_SAUCES[0];

  const price = BUILDER_BASE + bun.d + patty.d + cheese.d + sauce.d;
  const cheeseCount = cheese.id === 'two' ? 2 : cheese.id === 'one' ? 1 : 0;

  const groups: {
    title: string;
    value: string;
    set: (id: string) => void;
    opts: { id: string; name: string; d: number }[];
  }[] = [
    { title: '01 · Булка', value: bunId, set: setBunId, opts: BUILDER_BUNS },
    { title: '02 · Котлеты', value: pattyId, set: setPattyId, opts: BUILDER_PATTIES },
    { title: '03 · Сыр', value: cheeseId, set: setCheeseId, opts: BUILDER_CHEESES },
    { title: '04 · Соус', value: sauceId, set: setSauceId, opts: BUILDER_SAUCES },
  ];

  const onAdd = () => {
    add({
      name: `Свой бургер (${patty.count}× котлета)`,
      price,
      note: `${bun.name}, ${cheese.name.toLowerCase()}, ${sauce.name.toLowerCase()}`,
    });
    toast('Кастомный бургер — в корзине');
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <section id="builder" className="relative bg-butter py-16 md:py-24 border-y-[3px] border-ink dots-fire">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          kicker="Конструктор"
          title="Собери свой"
          note={`База — ${BUILDER_BASE} ₽: булка, котлета и салат. Дальше всё в твоих руках. Цена пересчитывается на лету — и бургер на экране тоже.`}
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* options */}
          <Reveal dir="left" className="space-y-8">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/70 mb-3">{g.title}</p>
                <div className="flex flex-wrap gap-2.5">
                  {g.opts.map((o) => {
                    const active = g.value === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => g.set(o.id)}
                        aria-pressed={active}
                        className={cx(
                          'inline-flex items-center gap-2 border-[3px] border-ink hs-sm press px-4 py-2.5 font-display font-bold text-xs uppercase tracking-wide',
                          active ? 'bg-ink text-butter' : 'bg-paper',
                        )}
                      >
                        {o.name}
                        <span className={cx('font-mono text-[10px] font-medium', active ? 'text-butter/70' : 'text-ink/50')}>
                          {o.d > 0 ? `+${o.d} ₽` : 'в базе'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="border-[4px] border-ink bg-paper hs-lg p-5 md:p-6 flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">Итого за конструкцию</p>
                <p className="font-display font-black text-4xl md:text-5xl tabular-nums leading-none mt-2">
                  <span key={price} className="pop inline-block">
                    {fmt(price)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={onAdd}
                className={cx(
                  'inline-flex items-center gap-2.5 border-[3px] border-ink hs press px-6 py-4 font-display font-extrabold uppercase text-sm tracking-wide',
                  added ? 'bg-pickle text-paper' : 'bg-fire text-paper',
                )}
              >
                {added ? <CheckIcon className="w-5 h-5" /> : <PlusIcon className="w-5 h-5" />}
                {added ? 'Готово' : 'В корзину'}
              </button>
            </div>
          </Reveal>

          {/* live burger preview */}
          <Reveal delay={120}>
            <div className="border-[4px] border-ink bg-paper hs-xl p-6 md:p-8 rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">Живой предпросмотр</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fire font-bold">
                  <span className="w-2 h-2 bg-fire rounded-full animate-pulse" />
                  рендер в реальном времени
                </span>
              </div>
              <BurgerStack
                bunColor={bun.color}
                pattyCount={patty.count}
                cheeseCount={cheeseCount}
                sauceColor={sauce.color}
              />
              <p className="mt-5 text-center font-mono text-xs uppercase tracking-[0.14em] text-ink/60 border-t-2 border-ink/10 pt-4">
                {bun.name} · {patty.name.toLowerCase()} · {cheese.name.toLowerCase()} · {sauce.name.toLowerCase()}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
