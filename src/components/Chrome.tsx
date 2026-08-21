import { useEffect, useState } from 'react';
import { fmt, useCart } from '../cart';
import { FREE_DELIVERY_FROM, TICKER_ITEMS } from '../data';
import { cx } from '../hooks';
import {
  BurgerIcon,
  CartIcon,
  CheckIcon,
  FlameIcon,
  MenuIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  XIcon,
} from '../icons';
import { shadowColor } from '../ui';

const NAV_LINKS = [
  { href: '#menu', label: 'Меню' },
  { href: '#builder', label: 'Конструктор' },
  { href: '#why', label: 'Почему мы' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#spots', label: 'Точки' },
];

export function TopTicker() {
  return (
    <div className="bg-ink text-butter border-b-[3px] border-ink">
      <div className="marquee py-2">
        <div className="marquee-track" style={{ '--dur': '34s' } as React.CSSProperties}>
          {[0, 1].map((chunk) => (
            <span key={chunk} className="inline-flex items-center">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em]"
                >
                  <FlameIcon className="w-3 h-3 mr-4 text-fire shrink-0" />
                  {item}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Nav() {
  const { count, bump, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cx(
        'sticky top-0 z-40 bg-paper border-b-[3px] border-ink transition-shadow duration-200',
        scrolled && 'shadow-[0_5px_0_0_var(--color-ink)]',
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 md:h-[74px] flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="ЖАР — на главную">
          <span className="grid place-items-center w-10 h-10 bg-fire text-butter border-[3px] border-ink hs-sm press">
            <FlameIcon className="w-5 h-5 flicker" />
          </span>
          <span className="font-display font-black text-2xl tracking-tight leading-none">
            ЖАР<span className="text-fire">.</span>
          </span>
          <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55 mt-1">
            смэш-бургеры
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Основная навигация">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] border-[3px] border-transparent transition-colors duration-150 hover:bg-ink hover:text-butter hover:border-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 bg-butter border-[3px] border-ink hs-sm press px-3.5 md:px-4 py-2 font-display font-bold text-sm uppercase tracking-wide"
            aria-label={`Корзина, ${count} позиций`}
          >
            <CartIcon className="w-5 h-5" />
            <span className="hidden md:inline">Корзина</span>
            {count > 0 && (
              <span
                key={bump}
                className="pop absolute -top-3 -right-3 grid place-items-center min-w-[26px] h-[26px] px-1 bg-fire text-paper border-2 border-ink font-mono text-[11px] font-bold"
              >
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-paper border-[3px] border-ink hs-sm press"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden border-t-[3px] border-ink bg-paper px-4 py-5 flex flex-col gap-1.5" aria-label="Мобильная навигация">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between border-[3px] border-ink bg-paper px-4 py-3 font-display font-bold uppercase text-lg hs-sm press"
            >
              {l.label}
              <span className="font-mono text-xs text-ink/40">0{i + 1}</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function CartDrawer() {
  const { isOpen, closeCart, lines, inc, dec, remove, clear, total, count } = useCart();
  const [phase, setPhase] = useState<'cart' | 'done'>('cart');
  const [orderNo, setOrderNo] = useState('');

  useEffect(() => {
    if (!isOpen) {
      const t = window.setTimeout(() => setPhase('cart'), 350);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  const progress = Math.min(100, Math.round((total / FREE_DELIVERY_FROM) * 100));

  const checkout = () => {
    setOrderNo(`Ж-${Math.floor(1000 + Math.random() * 9000)}`);
    clear();
    setPhase('done');
  };

  return (
    <>
      <div
        className={cx(
          'fixed inset-0 z-50 bg-ink/65 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none',
        )}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={cx(
          'fixed top-0 right-0 z-50 h-full w-full max-w-md bg-paper border-l-[3px] border-ink flex flex-col transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Корзина"
      >
        <div className="border-b-[3px] border-ink bg-butter px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <h2 className="font-display font-extrabold text-lg uppercase tracking-tight">
            Корзина{count > 0 ? ` (${count})` : ''}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="grid place-items-center w-10 h-10 bg-paper border-[3px] border-ink hs-sm press"
            aria-label="Закрыть корзину"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {phase === 'done' ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <span className="grid place-items-center w-20 h-20 bg-pickle text-paper border-[3px] border-ink hs-lg pop">
                <CheckIcon className="w-10 h-10" />
              </span>
              <p className="font-display font-black text-2xl uppercase">Заказ {orderNo} принят!</p>
              <p className="text-sm font-medium text-ink/70 max-w-xs leading-relaxed">
                Уже жарим. Курьер выедет через ~7 минут — пришлём СМС, когда будет у двери.
              </p>
              <span className="inline-flex items-center gap-2 border-[3px] border-ink bg-butter px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] hs-sm">
                <FlameIcon className="w-3.5 h-3.5 text-fire" />
                Ожидаемое время: 25–30 мин
              </span>
              <button
                type="button"
                onClick={() => {
                  setPhase('cart');
                  closeCart();
                }}
                className="mt-2 inline-flex items-center gap-2 bg-fire text-paper border-[3px] border-ink hs press px-5 py-3 font-display font-bold uppercase text-sm"
              >
                Новый заказ
              </button>
            </div>
          ) : lines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <span className="grid place-items-center w-20 h-20 bg-paper border-[3px] border-ink hs text-ink/70">
                <BurgerIcon className="w-10 h-10" />
              </span>
              <p className="font-display font-black text-xl uppercase">Пока пусто</p>
              <p className="text-sm font-medium text-ink/60 max-w-[240px]">
                Закинь сюда что-нибудь огненное — плита уже горячая.
              </p>
              <a
                href="#menu"
                onClick={closeCart}
                className="mt-2 inline-flex items-center gap-2 bg-butter border-[3px] border-ink hs press px-5 py-3 font-display font-bold uppercase text-sm"
              >
                В меню
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((l) => (
                <li key={l.key} className="relative border-[3px] border-ink bg-paper hs-sm p-3 flex gap-3">
                  {l.img ? (
                    <img
                      src={l.img}
                      alt=""
                      className="w-16 h-16 object-cover border-2 border-ink shrink-0"
                      loading="lazy"
                    />
                  ) : (
                    <span className="grid place-items-center w-16 h-16 bg-butter border-2 border-ink shrink-0">
                      <FlameIcon className="w-7 h-7 text-fire" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold text-sm uppercase leading-tight pr-6">{l.name}</p>
                    {l.note && (
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-ink/55 truncate">
                        {l.note}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => dec(l.key)}
                        className="grid place-items-center w-7 h-7 bg-paper border-2 border-ink press"
                        aria-label="Убавить"
                      >
                        <MinusIcon className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-mono text-sm font-bold">{l.qty}</span>
                      <button
                        type="button"
                        onClick={() => inc(l.key)}
                        className="grid place-items-center w-7 h-7 bg-butter border-2 border-ink press"
                        aria-label="Прибавить"
                      >
                        <PlusIcon className="w-3.5 h-3.5" />
                      </button>
                      <span className="ml-auto font-display font-extrabold text-sm">{fmt(l.price * l.qty)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(l.key)}
                    className="absolute top-2 right-2 grid place-items-center w-7 h-7 text-ink/50 hover:text-fire hover:bg-paper border-2 border-transparent hover:border-ink transition-colors"
                    aria-label={`Убрать ${l.name}`}
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {phase === 'cart' && lines.length > 0 && (
          <div className="shrink-0 border-t-[3px] border-ink p-5 space-y-4 bg-paper">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wide mb-1.5">
                <span>Доставка</span>
                <span className={cx('font-bold', total >= FREE_DELIVERY_FROM ? 'text-pickle' : 'text-ink/60')}>
                  {total >= FREE_DELIVERY_FROM
                    ? 'Бесплатно. Красавчик.'
                    : `До бесплатной — ${fmt(FREE_DELIVERY_FROM - total)}`}
                </span>
              </div>
              <div className="h-3.5 border-2 border-ink bg-paper overflow-hidden">
                <div
                  className={cx(
                    'h-full transition-all duration-500',
                    total >= FREE_DELIVERY_FROM ? 'bg-pickle' : 'bg-fire',
                  )}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink/60">Итого</span>
              <span className="font-display font-black text-2xl">{fmt(total)}</span>
            </div>
            <button
              type="button"
              onClick={checkout}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-fire text-paper border-[3px] border-ink hs press py-4 font-display font-extrabold uppercase tracking-wide"
            >
              <FlameIcon className="w-5 h-5" />
              Оформить · {fmt(total)}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

export function ToastStack() {
  const { toasts, dismiss } = useCart();
  return (
    <div className="fixed bottom-5 left-5 z-[70] flex flex-col gap-2.5 max-w-[calc(100vw-2.5rem)]" aria-live="polite">
      {toasts.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => dismiss(t.id)}
          className="toast-in flex items-center gap-3 bg-ink text-paper border-[3px] border-butter hs px-4 py-3 text-left"
          style={shadowColor('var(--color-fire)')}
        >
          <span className="grid place-items-center w-7 h-7 bg-fire border-2 border-butter shrink-0">
            <CheckIcon className="w-4 h-4" />
          </span>
          <span className="font-mono text-xs md:text-sm font-medium">{t.text}</span>
        </button>
      ))}
    </div>
  );
}
