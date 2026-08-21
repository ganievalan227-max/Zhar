import { useState } from 'react';
import type { ComponentType, FormEvent } from 'react';
import { fmt, useCart } from '../cart';
import { COMBO, FAQS, REVIEWS, SPOTS } from '../data';
import { cx, useCountdown } from '../hooks';
import {
  BikeIcon,
  CheckIcon,
  ClockIcon,
  FlameIcon,
  KnifeIcon,
  PhoneIcon,
  PinIcon,
  PlusIcon,
  PotIcon,
  TgIcon,
  VkIcon,
  WheatIcon,
  YtIcon,
} from '../icons';
import { Reveal, SectionHead, Stars, shadowColor } from '../ui';

/* ================= why ================= */

const WHY: { icon: ComponentType<{ className?: string }>; title: string; text: string }[] = [
  {
    icon: KnifeIcon,
    title: 'Рубим, а не покупаем',
    text: 'Мраморная говядина приходит целым отрубом, и мы рубим её сами каждое утро в 8:00. Никаких замороженных шайб из пакета — поэтому котлета пахнет мясом, а не морозилкой.',
  },
  {
    icon: FlameIcon,
    title: '90 секунд на плите',
    text: 'Чугунная плита разогрета до 280 °C. Шар мяса кидаем в жар и прижимаем прессом — получается тонкая котлета с рваной хрустящей коркой. Ровно 90 секунд, один переворот.',
  },
  {
    icon: PotIcon,
    title: 'Соусы своей варки',
    text: '«Огонь», копчёный BBQ и чили-мёд варим на своей кухне маленькими партиями. Когда партия заканчивается — соуса нет до завтра. Это не лень, это рецепт.',
  },
  {
    icon: WheatIcon,
    title: 'Булки пекутся в 7 утра',
    text: 'Картофельные и бриошь — из собственной пекарни. К открытию они ещё тёплые, к вечеру заканчиваются. Чёрную булку с углём печём по четвергам и субботам.',
  },
  {
    icon: BikeIcon,
    title: 'Горячим — или никак',
    text: 'Термосумки с подогревом и 30-минутная гарантия: опоздаем — ведро фри в подарок. Бургер, который едет к вам час, — это уже не бургер, а бутерброд.',
  },
];

export function WhySection() {
  return (
    <section id="why" className="relative bg-ink text-paper py-16 md:py-24 overflow-hidden dots-light">
      <FlameIcon className="absolute -right-24 -top-24 w-[420px] h-[420px] text-paper/[0.04] pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="inline-flex items-center gap-2 border-[3px] border-butter text-butter px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em]">
                <FlameIcon className="w-3.5 h-3.5" />
                Манифест
              </span>
              <h2 className="mt-5 font-display font-black uppercase leading-[0.98] tracking-tight text-4xl sm:text-5xl md:text-6xl">
                <span className="mask-line">
                  <span>Тяжёлый подход</span>
                </span>
                <span className="mask-line">
                  <span className="text-butter">к простой еде</span>
                </span>
              </h2>
              <p className="mt-6 max-w-md text-paper/70 font-medium leading-relaxed">
                Смэш-бургер выглядит просто: булка, мясо, сыр. Мы относимся к этой простоте с
                параноидальной серьёзностью — пять правил ниже не обсуждаются с первого дня.
              </p>
              <a
                href="#menu"
                className="mt-8 inline-flex items-center gap-3 bg-butter text-ink border-[3px] border-butter hs-lg press px-6 py-3.5 font-display font-extrabold uppercase text-sm tracking-wide"
                style={shadowColor('var(--color-fire)')}
              >
                Убедиться лично
                <FlameIcon className="w-4 h-4 text-fire" />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 60}>
              <div className="group flex gap-5 md:gap-7 border-b-[3px] border-paper/15 py-6 md:py-7 px-2 md:px-4 -mx-2 md:-mx-4 hover:bg-coal hover:px-2 md:hover:px-6 transition-all duration-300">
                <span className="font-mono text-sm font-bold text-butter/50 pt-2.5 shrink-0">0{i + 1}</span>
                <span
                  className="grid place-items-center w-14 h-14 shrink-0 bg-fire text-butter border-[3px] border-paper/80 hs group-hover:rotate-6 transition-transform duration-300"
                  style={shadowColor('var(--color-butter)')}
                >
                  <w.icon className="w-7 h-7" />
                </span>
                <div>
                  <h3 className="font-display font-extrabold text-xl md:text-2xl uppercase tracking-tight">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-base font-medium leading-relaxed text-paper/65 max-w-xl">
                    {w.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= reviews ================= */

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative bg-butter py-16 md:py-24 border-b-[3px] border-ink dots-fire overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          kicker="Народный контроль"
          title="После первого укуса"
          note="4.9 из 5 по 12 400 отзывам. Ниже — пять настоящих, с орфографией авторов и без купюр."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 90}>
              <div style={{ transform: `rotate(${r.tilt}deg)` }} className={cx('h-full', i === 1 && 'lg:translate-y-6', i === 4 && 'lg:-translate-y-3')}>
                <figure className="relative h-full flex flex-col border-[3px] border-ink bg-paper hs-lg press p-6 pt-9">
                  <span
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-3 w-24 h-7 bg-[#f2e2a4]/90 border-2 border-ink/10"
                    aria-hidden="true"
                  />
                  <Stars value={r.rating} />
                  <blockquote className="mt-4 text-sm md:text-[15px] font-medium leading-relaxed text-ink/80 flex-1">
                    «{r.text}»
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t-2 border-ink/10 flex items-center gap-3">
                    <span className="grid place-items-center w-11 h-11 shrink-0 bg-fire text-paper border-[3px] border-ink font-display font-black text-lg">
                      {r.name[0]}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm uppercase leading-tight">{r.name}</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">
                        {r.item} · {r.date}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          ))}

          {/* CTA tile */}
          <Reveal delay={180}>
            <div style={{ transform: 'rotate(2.4deg)' }} className="h-full lg:translate-y-4">
              <div className="h-full flex flex-col items-center justify-center gap-4 border-[3px] border-ink bg-ink text-paper hs-lg p-8 text-center">
                <FlameIcon className="w-12 h-12 text-fire flicker" />
                <p className="font-display font-black text-2xl uppercase leading-tight">
                  Хочешь сюда же?
                </p>
                <p className="text-sm font-medium text-paper/65 leading-relaxed">
                  Автор лучшего отзыва месяца получает год бесплатного фри. Да, целое ведро каждую неделю.
                </p>
                <a
                  href="#menu"
                  className="mt-2 inline-flex items-center gap-2 bg-butter text-ink border-[3px] border-butter hs press px-5 py-3 font-display font-bold uppercase text-xs tracking-wide"
                  style={shadowColor('var(--color-fire)')}
                >
                  Заработать отзыв
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================= combo ================= */

export function ComboSection() {
  const { add, toast, openCart } = useCart();
  const { h, m, s } = useCountdown();

  const grab = () => {
    add({ name: COMBO.name, price: COMBO.price, note: COMBO.note });
    toast('Комбо «Огонь» — в корзине');
    openCart();
  };

  return (
    <section className="relative bg-fire text-paper py-16 md:py-24 overflow-hidden">
      <span
        className="absolute -top-10 -right-8 font-display font-black text-[11rem] md:text-[17rem] leading-none text-outline select-none pointer-events-none"
        style={{ '--stroke': 'rgba(243,237,222,0.25)' } as React.CSSProperties}
        aria-hidden="true"
      >
        −20%
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal dir="left">
          <span className="inline-flex items-center gap-2 bg-butter text-ink border-[3px] border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] hs-sm">
            Акция дня
          </span>
          <h2 className="mt-5 font-display font-black uppercase leading-[0.95] tracking-tight text-5xl md:text-7xl">
            Комбо
            <br />
            «Огонь»
          </h2>
          <p className="mt-5 max-w-md text-paper/85 font-medium leading-relaxed">
            Фирменный ЖАР, ведро фри и кола со льдом — одним ударом. Работает до полуночи,
            продлевается каждую полночь. Да, мы щедрые.
          </p>
          <ul className="mt-6 space-y-2.5">
            {['Фирменный ЖАР · 380 г', 'Фри «Ведро» · 250 г', 'Кола со льдом · 400 мл'].map((line) => (
              <li key={line} className="flex items-center gap-3 font-mono text-sm font-medium uppercase tracking-wide">
                <span className="grid place-items-center w-6 h-6 shrink-0 bg-butter text-ink border-2 border-ink">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                {line}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span className="font-display font-black text-2xl text-paper/45 line-through decoration-4">
              {fmt(COMBO.oldPrice)}
            </span>
            <span className="font-display font-black text-5xl md:text-6xl tabular-nums">{fmt(COMBO.price)}</span>
            <button
              type="button"
              onClick={grab}
              className="inline-flex items-center gap-3 bg-butter text-ink border-[3px] border-ink hs-lg press px-7 py-4 font-display font-extrabold uppercase text-sm md:text-base tracking-wide"
            >
              Забрать комбо
              <FlameIcon className="w-5 h-5 text-fire" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex flex-col sm:flex-row items-center gap-8 lg:gap-10 justify-center">
            <img
              src="https://image.qwenlm.ai/generated-images/6ce6e97b-a2e3-411f-bfe6-d708f6063e95/_result.png"
              alt="Фри «Ведро» из комбо «Огонь»"
              loading="lazy"
              className="w-40 md:w-48 border-[4px] border-ink hs-xl rotate-3 hover:rotate-0 transition-transform duration-500"
            />
            <div
              className="w-full max-w-sm border-[4px] border-ink bg-ink p-6 md:p-7 hs-xl"
              style={shadowColor('var(--color-butter)')}
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-butter flex items-center gap-2">
                <ClockIcon className="w-4 h-4" />
                До конца акции
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3" role="timer" aria-label="Таймер акции">
                {[
                  { v: h, l: 'часы' },
                  { v: m, l: 'минуты' },
                  { v: s, l: 'секунды' },
                ].map((b) => (
                  <div key={b.l} className="bg-coal border-[3px] border-paper/25 py-3.5 text-center">
                    <p className="font-display font-black text-3xl md:text-4xl text-butter tabular-nums leading-none">
                      {b.v}
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/45">{b.l}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-mono text-[11px] text-paper/50 leading-relaxed">
                Таймер честный: в 00:00 цена вернётся к 687 ₽.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= faq ================= */

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHead
          kicker="Вопрос — ответ"
          title="Спрашивают чаще, чем просят соус"
        />
        <div>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 50}>
                <div className={cx('border-[3px] border-ink bg-paper hs-sm mb-4 transition-colors', isOpen && 'bg-butter/40')}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center gap-4 md:gap-5 px-5 md:px-6 py-4 md:py-5 text-left"
                  >
                    <span className={cx('font-mono text-sm font-bold shrink-0', isOpen ? 'text-fire' : 'text-ink/40')}>
                      0{i + 1}
                    </span>
                    <span className="flex-1 font-display font-extrabold uppercase tracking-tight text-sm md:text-lg leading-snug">
                      {f.q}
                    </span>
                    <span
                      className={cx(
                        'grid place-items-center w-10 h-10 shrink-0 border-[3px] border-ink bg-butter hs-sm transition-transform duration-300',
                        isOpen && 'rotate-45 bg-fire text-paper',
                      )}
                    >
                      <PlusIcon className="w-4 h-4" />
                    </span>
                  </button>
                  <div className={cx('acc-body', isOpen && 'open')}>
                    <div className="acc-inner">
                      <p className="px-5 md:px-6 pb-5 md:pb-6 pl-[3.4rem] md:pl-[4rem] text-sm md:text-base font-medium text-ink/70 leading-relaxed">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================= spots ================= */

export function SpotsSection() {
  const { toast } = useCart();
  return (
    <section id="spots" className="relative bg-ink text-paper py-16 md:py-24 border-t-[3px] border-ink dots-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          light
          kicker="География огня"
          title="Три точки. Одна плита."
          note="Доставка из каждой точки — 30 минут по району. Самовывоз собираем за 10–15 минут, ждать у кассы не придётся."
        />
        <div className="grid md:grid-cols-3 gap-7 md:gap-8">
          {SPOTS.map((sp, i) => (
            <Reveal key={sp.name} delay={i * 90} className="h-full">
              <article
                className="h-full flex flex-col bg-coal border-[3px] border-paper/30 hs-lg press p-6"
                style={shadowColor('var(--color-butter)')}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-extrabold text-lg uppercase leading-tight text-butter">{sp.name}</h3>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50 border-2 border-paper/25 px-2 py-1">
                    {sp.metro}
                  </span>
                </div>
                <ul className="mt-5 mb-6 space-y-3 text-sm font-medium text-paper/75">
                  <li className="flex items-center gap-2.5">
                    <PinIcon className="w-4 h-4 text-fire shrink-0" />
                    {sp.address}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <ClockIcon className="w-4 h-4 text-fire shrink-0" />
                    {sp.hours}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <PhoneIcon className="w-4 h-4 text-fire shrink-0" />
                    <a href={`tel:${sp.phone.replace(/[^+\d]/g, '')}`} className="hover:text-butter transition-colors">
                      {sp.phone}
                    </a>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => toast(`Доставка из «${sp.name.split('× ')[1]}» доступна`)}
                  className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-butter text-ink border-[3px] border-ink hs-sm press py-3 font-display font-bold uppercase text-xs tracking-wide"
                >
                  Заказать сюда
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= footer ================= */

export function Footer() {
  const { toast } = useCart();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setState('error');
      window.setTimeout(() => setState((s) => (s === 'error' ? 'idle' : s)), 600);
      return;
    }
    setState('done');
    toast('Вы в списке. Первое письмо — в пятницу');
  };

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 md:pt-20 pb-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <a href="#top" className="inline-flex items-center gap-2.5">
            <span className="grid place-items-center w-11 h-11 bg-fire text-butter border-[3px] border-butter hs-sm press">
              <FlameIcon className="w-6 h-6 flicker" />
            </span>
            <span className="font-display font-black text-3xl tracking-tight">
              ЖАР<span className="text-fire">.</span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-paper/60">
            Смэш-бургеры с 2019 года. Мясо рубим сами, жарим 90 секунд и несём горячим. Всё
            остальное — шум и дым от плиты.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { Icon: TgIcon, label: 'Telegram', href: 'https://t.me' },
              { Icon: VkIcon, label: 'ВКонтакте', href: 'https://vk.com' },
              { Icon: YtIcon, label: 'YouTube', href: 'https://youtube.com' },
            ].map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid place-items-center w-11 h-11 border-[3px] border-paper/30 text-paper/70 hover:bg-fire hover:text-paper hover:border-fire transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <nav className="lg:col-span-3" aria-label="Разделы сайта">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-butter">Разделы</p>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            {[
              ['Меню', '#menu'],
              ['Конструктор', '#builder'],
              ['Почему мы', '#why'],
              ['Отзывы', '#reviews'],
              ['Вопросы', '#faq'],
              ['Точки', '#spots'],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-paper/65 hover:text-butter transition-colors inline-flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-fire group-hover:w-3 transition-all" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-butter">
            Первым узнавай про акции
          </p>
          {state === 'done' ? (
            <div className="mt-4 flex items-center gap-3 border-[3px] border-pickle bg-pickle/20 px-4 py-3.5">
              <CheckIcon className="w-5 h-5 text-pickle shrink-0" />
              <p className="text-sm font-medium text-paper/85">Готово! Первое письмо уйдёт в пятницу, с анонсом чёрной булки.</p>
            </div>
          ) : (
            <form onSubmit={submit} className={cx('mt-4', state === 'error' && 'shake-x')} noValidate>
              <div className="flex">
                <label htmlFor="nl-email" className="sr-only">
                  Электронная почта
                </label>
                <input
                  id="nl-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="pochta@primer.ru"
                  className={cx(
                    'min-w-0 flex-1 bg-coal border-[3px] border-paper/30 border-r-0 px-4 py-3 font-mono text-sm text-paper placeholder:text-paper/30 focus:border-butter focus:outline-none',
                    state === 'error' && 'border-fire',
                  )}
                />
                <button
                  type="submit"
                  className="shrink-0 bg-fire border-[3px] border-paper/60 px-5 font-display font-bold uppercase text-xs tracking-wide press"
                  style={shadowColor('var(--color-butter)')}
                >
                  Огонь
                </button>
              </div>
              {state === 'error' && (
                <p className="mt-2 font-mono text-xs text-fire font-bold">Похоже, в почте нет «@». Проверь — и по новой.</p>
              )}
            </form>
          )}
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/35">
            Раз в неделю. Без спама. Отписка в один клик.
          </p>
        </div>
      </div>

      <div className="border-t-[3px] border-paper/15 overflow-hidden select-none" aria-hidden="true">
        <p className="text-center font-display font-black leading-[0.85] text-[24vw] lg:text-[15rem] text-outline -mb-4 lg:-mb-8" style={{ '--stroke': 'rgba(255,200,56,0.4)' } as React.CSSProperties}>
          ЖАР
        </p>
      </div>

      <div className="border-t-[3px] border-paper/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/40">
          <span>© 2026 ЖАР. Сделано с огнём 🔥 без единого замороженного котлето-компромисса</span>
          <button
            type="button"
            onClick={() => toast('Документы у юриста — вернёмся с огнём')}
            className="hover:text-butter transition-colors"
          >
            Политика конфиденциальности
          </button>
        </div>
      </div>
    </footer>
  );
}
