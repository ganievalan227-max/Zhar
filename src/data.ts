export type Cat = 'burgers' | 'snacks' | 'drinks';

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  weight: string;
  kcal: number;
  spice: 0 | 1 | 2 | 3;
  img: string;
  cat: Cat;
  badge?: string;
}

const IMG = {
  hero: 'https://image.qwenlm.ai/generated-images/2fb6ec1b-b7e4-40f5-98a2-afaf6d364296/_result.png',
  classic: 'https://image.qwenlm.ai/generated-images/d7c99aeb-a65e-4959-bf56-2f621396b918/_result.png',
  double: 'https://image.qwenlm.ai/generated-images/f20ac954-af87-41a2-b560-f44987a16966/_result.png',
  bbq: 'https://image.qwenlm.ai/generated-images/e4c29f63-3bdb-44d3-b874-889e782ec135/_result.png',
  spicy: 'https://image.qwenlm.ai/generated-images/dd0c052f-ef9e-470f-a1e6-2c240b889733/_result.png',
  fries: 'https://image.qwenlm.ai/generated-images/6ce6e97b-a2e3-411f-bfe6-d708f6063e95/_result.png',
  nuggets: 'https://image.qwenlm.ai/generated-images/adcc632d-9ce4-4cbb-a576-fa3b3e0e0a09/_result.png',
  shake: 'https://image.qwenlm.ai/generated-images/e6550cff-1fb5-456d-b2ce-c0af140fcc7a/_result.png',
};

export const HERO_IMG = IMG.hero;

export const MENU: MenuItem[] = [
  {
    id: 'b-firm',
    name: 'Фирменный ЖАР',
    desc: 'Двойной смэш, чеддер, карамелизированный лук, фирменный соус «Огонь» и хрустящая корка по краю.',
    price: 429,
    weight: '380 г',
    kcal: 890,
    spice: 1,
    img: IMG.hero,
    cat: 'burgers',
    badge: 'ХИТ',
  },
  {
    id: 'b-classic',
    name: 'Классик',
    desc: 'Одна честная котлета, американский сыр, маринованный огурец, красный лук и горчичный соус.',
    price: 339,
    weight: '290 г',
    kcal: 640,
    spice: 0,
    img: IMG.classic,
    cat: 'burgers',
  },
  {
    id: 'b-double',
    name: 'Двойной удар',
    desc: 'Две котлеты, два слоя тянущегося чеддера, жареный лук. Для тех, кто пришёл поесть, а не фотографировать.',
    price: 459,
    weight: '420 г',
    kcal: 1010,
    spice: 0,
    img: IMG.double,
    cat: 'burgers',
    badge: 'МНОГО МЯСА',
  },
  {
    id: 'b-bbq',
    name: 'BBQ Бекон',
    desc: 'Хрустящий бекон, копчёный BBQ-соус, луковое кольцо прямо на булке. Дымно, липко, правильно.',
    price: 479,
    weight: '400 г',
    kcal: 960,
    spice: 1,
    img: IMG.bbq,
    cat: 'burgers',
  },
  {
    id: 'b-hot',
    name: 'Огненный',
    desc: 'Халапеньо, перечный джек, соус чили-мёд и хлопья чили на булке. Шкала: «вы держитесь».',
    price: 399,
    weight: '330 г',
    kcal: 780,
    spice: 3,
    img: IMG.spicy,
    cat: 'burgers',
    badge: 'ОСТРО',
  },
  {
    id: 's-fries',
    name: 'Фри «Ведро»',
    desc: 'Большое ведро картофеля двойной обжарки с морской солью. Соус — на выбор, щедро.',
    price: 219,
    weight: '250 г',
    kcal: 620,
    spice: 0,
    img: IMG.fries,
    cat: 'snacks',
  },
  {
    id: 's-nuggets',
    name: 'Наггетсы ×9',
    desc: 'Куриное бедро в хрустящей панировке, девять штук. Медовая горчица уже в коробке.',
    price: 269,
    weight: '270 г',
    kcal: 710,
    spice: 0,
    img: IMG.nuggets,
    cat: 'snacks',
  },
  {
    id: 'd-shake',
    name: 'Ягодный шейк',
    desc: 'Густой милкшейк на пломбире с лесными ягодами, сливки, вишня. Трубочка широкая — честно.',
    price: 289,
    weight: '400 мл',
    kcal: 480,
    spice: 0,
    img: IMG.shake,
    cat: 'drinks',
    badge: 'НОВИНКА',
  },
];

export const TICKER_ITEMS = [
  'Доставка 30 минут — или фри в подарок',
  'Мясо рубим каждое утро',
  'Смэш — это хруст',
  'Комбо «Огонь» −20% до полуночи',
  'Без заморозки. Без компромиссов',
  'Жарим 90 секунд на раскалённой плите',
];

export interface Review {
  name: string;
  text: string;
  rating: number;
  item: string;
  date: string;
  tilt: number;
}

export const REVIEWS: Review[] = [
  {
    name: 'Даня К.',
    text: 'Корка у котлеты такая, что слышно через наушники. «Двойной удар» — это не название, это диагноз. Лучший смэш в городе, проверял лично три раза за неделю.',
    rating: 5,
    item: 'Двойной удар',
    date: '12 января',
    tilt: -2.5,
  },
  {
    name: 'Марина С.',
    text: 'Заказывала «Огненный» на спор. Спор выиграла, достоинство потеряла, повторила бы. Соус чили-мёд — гениально, сначала сладко, потом больно.',
    rating: 5,
    item: 'Огненный',
    date: '28 декабря',
    tilt: 1.8,
  },
  {
    name: 'Тимур',
    text: 'Привезли за 24 минуты, фри был горячий, булка не размокла. Для доставки это фантастика. Отдельный плюс за ведро картошки — оно реально ведро.',
    rating: 4,
    item: 'Фри «Ведро»',
    date: '3 февраля',
    tilt: -1.2,
  },
  {
    name: 'Оля и Серёжа',
    text: 'Собрали свои бургеры в конструкторе: чёрная булка, три котлеты, двойной чеддер. Выглядело как небоскрёб, съелось за четыре минуты. Серёжа до сих пор молчит.',
    rating: 5,
    item: 'Свой бургер',
    date: '19 января',
    tilt: 2.2,
  },
  {
    name: 'Глеб В.',
    text: 'Я из тех, кто пишет «много букв». Коротко: BBQ Бекон — лучшее, что случалось с моим обедом за год. Луковое кольцо на булке — маркетинговый ход, который работает.',
    rating: 5,
    item: 'BBQ Бекон',
    date: '7 февраля',
    tilt: -1.8,
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Что вообще такое «смэш»?',
    a: 'Это когда шар рубленой говядины кидают на раскалённую плиту и с силой прижимают прессом. Котлета получается тонкой, с рваной хрустящей коркой по краю — именно она даёт вкус «поджаренного мяса», который невозможно получить на гриле. Жарим ровно 90 секунд, переворачиваем один раз.',
  },
  {
    q: 'Как быстро привозите заказ?',
    a: 'В пределах зоны доставки — 30 минут, это гарантия: опоздаем — ведро фри в подарок. Заказы с собой собираем за 10–15 минут. В пятницу вечером может быть плотнее, но кухня работает в две смены, так что очередь движется.',
  },
  {
    q: 'Насколько реально острый «Огненный»?',
    a: 'Честно: халапеньо, перечный джек и соус чили-мёд — это уверенные 7/10 по нашей внутренней шкале. Едоки со стажем называют его «приятно больно». Если сомневаетесь, берите Классик, а чили-мёд можно добавить соусом отдельно — он есть в меню соусов.',
  },
  {
    q: 'Можно ли без глютена / без мяса?',
    a: 'Булки без глютена печём по вторникам и четвергам — уточняйте в точке. Вегетарианская котлета из нута и печёного перца есть в конструкторе: собираете бургер сами и выбираете «нут-котлета» вместо говядины. Вкусно даже убеждённым мясоедам.',
  },
  {
    q: 'Вы открыываете франшизу?',
    a: 'Да, с этого года. Сейчас работаем над стандартами, чтобы бургер в Казани хрустел ровно так же, как на Патриархах. Оставьте почту в форме внизу — пришлём презентацию, когда откроем набор партнёров.',
  },
];

export interface Spot {
  name: string;
  address: string;
  metro: string;
  hours: string;
  phone: string;
}

export const SPOTS: Spot[] = [
  {
    name: 'ЖАР × Патриаршие',
    address: 'Москва, Малая Бронная, 22',
    metro: 'м. Маяковская',
    hours: '11:00 — 23:00, пт–сб до 01:00',
    phone: '+7 495 120-45-67',
  },
  {
    name: 'ЖАР × Флакон',
    address: 'Москва, Б. Новодмитровская, 36, стр. 2',
    metro: 'м. Дмитровская',
    hours: '11:00 — 22:00, ежедневно',
    phone: '+7 495 120-45-68',
  },
  {
    name: 'ЖАР × Сити',
    address: 'Москва, Пресненская наб., 10, −1 этаж',
    metro: 'м. Деловой центр',
    hours: '10:00 — 22:00, пн–пт с 8:00 завтраки',
    phone: '+7 495 120-45-69',
  },
];

export interface BuilderOpt {
  id: string;
  name: string;
  d: number;
}

export const BUILDER_BASE = 199;

export const BUILDER_BUNS: (BuilderOpt & { color: string })[] = [
  { id: 'classic', name: 'Классическая', d: 0, color: '#f2b03d' },
  { id: 'brioche', name: 'Бриошь', d: 30, color: '#e89b2e' },
  { id: 'black', name: 'Чёрная с углём', d: 40, color: '#35291f' },
];

export const BUILDER_PATTIES: (BuilderOpt & { count: number })[] = [
  { id: 'p1', name: '1 котлета', d: 0, count: 1 },
  { id: 'p2', name: '2 котлеты', d: 150, count: 2 },
  { id: 'p3', name: '3 котлеты', d: 300, count: 3 },
];

export const BUILDER_CHEESES: BuilderOpt[] = [
  { id: 'none', name: 'Без сыра', d: 0 },
  { id: 'one', name: 'Чеддер', d: 60 },
  { id: 'two', name: 'Двойной чеддер', d: 110 },
];

export const BUILDER_SAUCES: (BuilderOpt & { color: string })[] = [
  { id: 'fire', name: 'Фирменный «Огонь»', d: 0, color: '#e8402c' },
  { id: 'bbq', name: 'BBQ', d: 30, color: '#7a3b12' },
  { id: 'chili-honey', name: 'Чили-мёд', d: 40, color: '#f07818' },
];

export const COMBO = {
  name: 'Комбо «Огонь»',
  note: 'Фирменный ЖАР + фри + кола со льдом',
  price: 549,
  oldPrice: 687,
};

export const FREE_DELIVERY_FROM = 999;
