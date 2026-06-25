/**
 * Full menu for the "Sandal" cafe.
 *
 * Dish names are localized objects { ru, kk } — the brief supplies Kazakh names
 * for many dishes, so the menu is genuinely bilingual. Where no Kazakh name was
 * given, kk falls back to the Russian form (standard for cafe menus in KZ).
 * Prices live here only so the two locales never drift. Unsplash photo URLs are
 * validated after build.
 */

import type { Locale } from '@/i18n/routing';

export interface LName {
  ru: string;
  kk: string;
}

export interface MenuItem {
  name: LName;
  price: number;
  /** Secondary label: extra price tiers, volumes, pieces. */
  note?: string;
  premium?: boolean;
  image?: string;
}

export interface MenuCategory {
  id: string;
  labelKey: string;
  image: string;
  items: MenuItem[];
}

/** Pick the localized name for the active locale. */
export function pickName(name: LName, locale: string): string {
  return locale === 'kk' ? name.kk : name.ru;
}

const n = (ru: string, kk?: string): LName => ({ ru, kk: kk ?? ru });

// Curated Unsplash photography (validated after build).
export const IMG = {
  hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80',
  interior:
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80',
  cabin:
    'https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1400&q=80',
  appetizers:
    'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=1200&q=80',
  salads:
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80',
  shashlik:
    'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=1200&q=80',
  soups:
    'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=80',
  tomyam:
    'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1200&q=80',
  mains:
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80',
  pasta:
    'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200&q=80',
  steaks:
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1200&q=80',
  dorado:
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200&q=80',
  fryer:
    'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=1200&q=80',
  burgers:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80',
  pizza:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80',
  hachapuri:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80',
  desserts:
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=80',
  icecream:
    'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=1200&q=80',
  sides:
    'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=1200&q=80',
  coffee:
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=80',
  beer: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1200&q=80',
  wine: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80',
  whisky:
    'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=1200&q=80',
} as const;

export const menu: MenuCategory[] = [
  {
    id: 'appetizers',
    labelKey: 'appetizers',
    image: IMG.appetizers,
    items: [
      { name: n('Закуска по-русски', 'Орыс тіскебасары'), price: 2690 },
      { name: n('Кавказ'), price: 3090 },
      { name: n('Разносол', 'Тұздалған көкөністер'), price: 3290 },
      { name: n('Креветки', 'Асшаяндар'), price: 3990 },
      { name: n('Мясное ассорти', 'Ет ассортименті'), price: 4290 },
      { name: n('Пивной сет №1', 'Сырлы ассортимент №1'), price: 5890 },
      { name: n('Пивной сет №2'), price: 5990 },
    ],
  },
  {
    id: 'salads',
    labelKey: 'salads',
    image: IMG.salads,
    items: [
      { name: n('Ачичук'), price: 2490 },
      { name: n('Греческий салат'), price: 2590 },
      { name: n('Сугроб'), price: 2690 },
      { name: n('Фантазия'), price: 2690 },
      { name: n('Витаминка'), price: 2690 },
      { name: n('Чудо в перьях', 'Қауырсындағы ғажайып'), price: 2790 },
      { name: n('Горячий салат', 'Ыстық салат'), price: 2890 },
      { name: n('Салат из печени', 'Бауырдан салат'), price: 2890 },
      { name: n('Баклажан свит-чили'), price: 2990 },
      { name: n('Шанхай'), price: 2990 },
      { name: n('Сельдь под шубой', 'Тон астындағы майшабақ'), price: 2990 },
      { name: n('Тайский'), price: 2990 },
      { name: n('Мармара'), price: 2990 },
      { name: n('Пхень-Янь'), price: 2990 },
      { name: n('Цезарь с курицей'), price: 2990 },
      { name: n('Sandal'), price: 3090 },
      { name: n('Говяжий острый салат'), price: 3090 },
      { name: n('Руккола с креветкой'), price: 3090 },
      { name: n('Руккола с сёмгой'), price: 3090 },
      { name: n('Тако с говядиной'), price: 3090 },
      { name: n('Тако с курицей'), price: 2990 },
      { name: n('Цезарь с креветкой'), price: 3190 },
      { name: n('Цезарь с сёмгой'), price: 3190 },
    ],
  },
  {
    id: 'shashlik',
    labelKey: 'shashlik',
    image: IMG.shashlik,
    items: [
      { name: n('Окорочка', 'Тауық еті'), price: 1700 },
      { name: n('Крылышки', 'Тауық қанаттары'), price: 1700 },
      { name: n('Люля кебаб'), price: 1800 },
      { name: n('Куриное филе', 'Тауық филесі'), price: 1900 },
      { name: n('Шашлык рулет', 'Кәуап рулет'), price: 2000 },
      { name: n('Шампиньоны'), price: 2300 },
      { name: n('Утка', 'Үйрек еті'), price: 2300 },
      { name: n('Адана кебаб'), price: 2300 },
      { name: n('Баранина', 'Қой еті'), price: 3000 },
      { name: n('Наполеон'), price: 3200 },
      { name: n('Ассорти'), price: 24990, premium: true, image: IMG.shashlik },
    ],
  },
  {
    id: 'soups',
    labelKey: 'soups',
    image: IMG.soups,
    items: [
      { name: n('Окрошка'), price: 1990 },
      { name: n('Чечевичный суп', 'Жасымық сорпасы'), price: 1990 },
      { name: n('Куриная лапша', 'Тауық кеспесі'), price: 1990 },
      { name: n('Пельмени', 'Тұшпара'), price: 1990 },
      { name: n('Борщ'), price: 1990 },
      { name: n('Келле пача'), price: 2090 },
      { name: n('Шурпа'), price: 2590 },
      { name: n('Солянка'), price: 2590 },
      { name: n('Рамён с курицей'), price: 2590 },
      { name: n('Рамён с говядиной'), price: 2790 },
      { name: n('Рамён с креветкой'), price: 3090 },
      { name: n('Рамён с сёмгой'), price: 3090 },
      { name: n('Том-ям'), price: 3990, premium: true, image: IMG.tomyam },
    ],
  },
  {
    id: 'mains',
    labelKey: 'mains',
    image: IMG.mains,
    items: [
      { name: n('Жареные пельмени', 'Қуырылған тұшпара'), price: 2590 },
      { name: n('Кофте (котлеты на мангале)'), price: 2790 },
      { name: n('Плов', 'Палау'), price: 2890 },
      { name: n('Гуйру'), price: 2890 },
      { name: n('Хинкали'), price: 2990 },
      { name: n('Манты на пару', 'Буда піскен манты'), price: 3090 },
      { name: n('Нарын с бульоном'), price: 3090 },
      { name: n('Кисло-сладкая курица'), price: 3190 },
      { name: n('Жареный лагман', 'Қуырылған лағман'), price: 3190 },
      { name: n('Курица в сливочном соусе'), price: 3290 },
      { name: n('Курица в соусе барбекю'), price: 3290 },
      { name: n('Садж-таба с курицей'), price: 3290 },
      { name: n('Жареные манты', 'Қуырылған манты'), price: 3290 },
      { name: n('Садж-таба с говядиной'), price: 3390 },
      { name: n('Али-Назик'), price: 3590 },
      { name: n('Рагу без сыра'), price: 3590 },
      { name: n('Креветки гувенчь'), price: 3690 },
      { name: n('Рагу с сыром'), price: 3690 },
      { name: n('Рагу с грибами'), price: 3790 },
      { name: n('Бефстроганоф'), price: 3790 },
      { name: n('Казан-кебаб'), price: 4190 },
      { name: n('Фажита с курицей'), price: 4290 },
      { name: n('Фажита с говядиной'), price: 4390 },
    ],
  },
  {
    id: 'pasta',
    labelKey: 'pasta',
    image: IMG.pasta,
    items: [
      { name: n('Паста с курицей'), price: 3190 },
      { name: n('Паста с сёмгой'), price: 3490 },
      { name: n('Паста с креветками'), price: 3490 },
    ],
  },
  {
    id: 'steaks',
    labelKey: 'steaks',
    image: IMG.steaks,
    items: [
      { name: n('Шницель'), price: 3190 },
      { name: n('Жареный судак'), price: 3290 },
      { name: n('Куриный стейк в сливочном соусе'), price: 4390 },
      { name: n('Стейк Аржантин'), price: 5890 },
      { name: n('Стейк Мексика'), price: 5890 },
      { name: n('Дорадо (морская рыба)'), price: 5890 },
      { name: n('Стейк Медальон'), price: 5990 },
      { name: n('Дорадо от шефа'), price: 5990, premium: true, image: IMG.dorado },
      { name: n('Стейк из сёмги на мангале'), price: 6390 },
      { name: n('Стейк Рибай'), price: 6590, premium: true, image: IMG.steaks },
    ],
  },
  {
    id: 'fryer',
    labelKey: 'fryer',
    image: IMG.fryer,
    items: [
      { name: n('Фри'), price: 1090 },
      { name: n('Луковые кольца'), price: 1390 },
      { name: n('Картофельные дольки'), price: 1390 },
      { name: n('Наггетсы', 'Наггетс'), price: 1590, note: '6 шт' },
      { name: n('Сырные палочки'), price: 2590 },
    ],
  },
  {
    id: 'burgers',
    labelKey: 'burgers',
    image: IMG.burgers,
    items: [
      { name: n('Чикенбургер'), price: 2290 },
      { name: n('Гамбургер'), price: 2390 },
      { name: n('Чизбургер'), price: 2490 },
      { name: n('Чикен', 'Чикен'), price: 3990, note: '15 шт' },
    ],
  },
  {
    id: 'pizza',
    labelKey: 'pizza',
    image: IMG.pizza,
    items: [
      { name: n('Лахмаджун'), price: 1990 },
      { name: n('Пиде сырный'), price: 2590 },
      { name: n('Пиде ассорти'), price: 2690 },
      { name: n('Пиде мясной'), price: 2690 },
      { name: n('Бейти-сарма'), price: 2790 },
      { name: n('Грибной-сарма'), price: 2790 },
      { name: n('Хачапури по-аджарски'), price: 2890, premium: true, image: IMG.hachapuri },
      { name: n('Маргарита'), price: 3090 },
      { name: n('Детская пицца'), price: 3090 },
      { name: n('Пепперони'), price: 3590 },
      { name: n('Пицца мясная'), price: 3590 },
      { name: n('Пицца 4 сыра'), price: 3690 },
      { name: n('Чикен-хауз'), price: 3690 },
      { name: n('Цезарь (пицца)'), price: 3890 },
      { name: n('4 сезона'), price: 3890 },
    ],
  },
  {
    id: 'desserts',
    labelKey: 'desserts',
    image: IMG.desserts,
    items: [
      { name: n('Пахлова с орехами'), price: 1690, note: '1 шт — 500' },
      { name: n('Брауни'), price: 1690 },
      { name: n('Сникерс'), price: 1690 },
      { name: n('Хавуч'), price: 1690 },
      { name: n('Красный бархат'), price: 1690 },
      { name: n('Молочная девочка'), price: 1690 },
      { name: n('Вупи пай'), price: 1690 },
      { name: n('Медовик'), price: 1690 },
      { name: n('Пахлова с фисташками'), price: 550, note: '1 шт' },
    ],
  },
  {
    id: 'icecream',
    labelKey: 'icecream',
    image: IMG.icecream,
    items: [
      { name: n('Сливочное'), price: 1690 },
      { name: n('С шоколадной крошкой'), price: 1690 },
      { name: n('Шоколадное'), price: 1690 },
      { name: n('Фруктовое'), price: 1690 },
      { name: n('Фруктовая нарезка'), price: 2490 },
    ],
  },
  {
    id: 'sides',
    labelKey: 'sides',
    image: IMG.sides,
    items: [
      { name: n('Лепёшки'), price: 300 },
      { name: n('Рис'), price: 590 },
      { name: n('Пюре'), price: 590 },
      { name: n('Воздушные лепёшки'), price: 590 },
      { name: n('Томатный соус (острый)'), price: 400 },
      { name: n('Белый соус'), price: 400 },
      { name: n('Тар-тар'), price: 400 },
      { name: n('Соус барбекю'), price: 400 },
      { name: n('Халапеньо'), price: 400 },
      { name: n('Сырный соус'), price: 450 },
    ],
  },
  {
    id: 'drinks',
    labelKey: 'drinks',
    image: IMG.coffee,
    items: [
      { name: n('Эспрессо'), price: 800, note: '120 мл' },
      { name: n('Двойной американо'), price: 800, note: '200 мл' },
      { name: n('Капучино'), price: 900, note: '345 мл' },
      { name: n('Латте'), price: 1000, note: '380 мл' },
      { name: n('Мокачино'), price: 1000, note: '310 мл' },
      { name: n('Шоколадное латте'), price: 1000, note: '330 мл' },
      { name: n('Горячий шоколад'), price: 1000, note: '330 мл' },
      { name: n('Банановый раф'), price: 1000, note: '380 мл' },
      { name: n('Чёрный чай'), price: 400, note: '400 / 1000 / 1400' },
      { name: n('Зелёный чай'), price: 400, note: '400 / 1000 / 1400' },
      { name: n('Облепиховый чай'), price: 1800, note: '1 л / 1.8 л · 1800 / 2300' },
      { name: n('Чай массало'), price: 2200, note: '2200 / 2700' },
      { name: n('Молочные коктейли'), price: 1890, note: 'шоколад / клубника / сливки' },
      { name: n('Лимонады и морсы'), price: 2300, note: '1 л · мохито, манго-маракуйя и др.' },
      { name: n('Turan вода'), price: 700, note: '0.5 / 1 л · 700 / 800' },
      { name: n('Pepsi / Cola'), price: 900, note: '0.5 / 1 л · 900 / 1500' },
      { name: n('Borjomi'), price: 1500, note: '0.5 л' },
      { name: n('Сок Dada'), price: 1600, note: '1 л' },
    ],
  },
  {
    id: 'beer',
    labelKey: 'beer',
    image: IMG.beer,
    items: [
      { name: n('Жатецкий гусь'), price: 900, note: '0.5 л' },
      { name: n('Шымкент 13 Region'), price: 900, note: '0.5 л' },
      { name: n('Прага'), price: 900, note: '0.5 л' },
      { name: n('Пиво 0 (безалкогольное)'), price: 1000, note: '0.5 л' },
      { name: n('Carlsberg'), price: 1200, note: '0.5 л' },
      { name: n('Garage'), price: 1200, note: '0.4 л' },
      { name: n('Bud'), price: 1200, note: '0.5 л' },
      { name: n('Miller'), price: 1500, note: '0.5 л' },
      { name: n('Сухарики'), price: 600, note: 'к пиву' },
      { name: n('Курт'), price: 650, note: 'к пиву' },
      { name: n('Арахис'), price: 700, note: 'к пиву' },
      { name: n('Чипсы'), price: 800, note: 'к пиву' },
      { name: n('Чечил'), price: 1000, note: 'к пиву' },
      { name: n('Фисташки'), price: 1300, note: 'к пиву' },
    ],
  },
  {
    id: 'alcohol',
    labelKey: 'alcohol',
    image: IMG.whisky,
    items: [
      { name: n('Синяя гора'), price: 1100, note: 'водка · 0.1 / 0.5 л · 1100 / 5500' },
      { name: n('Хортиция'), price: 1400, note: 'водка · 0.1 / 0.5 / 0.7 л · 1400 / 7000 / 9800' },
      { name: n('Kyzylzhar Legend of Kazakhstan'), price: 1500, note: 'водка · 1500 / 7500 / 10500' },
      { name: n('Absolut Original'), price: 2800, note: 'водка · 0.1 / 0.5 л · 2800 / 14000' },
      { name: n('Бахус Казахстан 3*'), price: 1440, note: 'коньяк · 0.1 / 0.5 л · 1440 / 7200' },
      { name: n('Ararat 3*'), price: 2400, note: 'коньяк · 0.1 / 0.5 л · 2400 / 12000' },
      { name: n('Niko Pirosmani 3* (Грузия)'), price: 2100, note: 'коньяк · 2100 / 10500' },
      { name: n('Вино Грузия (ассорти)'), price: 1000, note: '0.1 / 0.75 л · 1000 / 7000' },
      { name: n('Вино Молдова (ассорти)'), price: 1100, note: '0.1 / 0.75 л · 1100 / 7500' },
      { name: n('Советское GW'), price: 4500, note: 'игристое · 0.75 л' },
      { name: n('Martini'), price: 7500, note: '0.5 л' },
      { name: n('Propeller Whiskey / Rom'), price: 2500, note: '0.1 / 0.5 л · 2500 / 13000' },
      { name: n("Ballantine's"), price: 3000, note: 'виски · 3000 / 15000' },
      { name: n('Jameson'), price: 4100, note: 'виски · 4100 / 20500' },
      { name: n('Olmeca Gold'), price: 3000, note: 'текила · 3000 / 15000 / 21000' },
    ],
  },
];

// ─────────────────────────── SIGNATURE ───────────────────────────

export interface Signature {
  name: LName;
  price: number;
  descKey: string;
  image: string;
  premium?: boolean;
}

export const signatureDishes: Signature[] = [
  { name: n('Стейк Рибай'), price: 6590, descKey: 'ribeye', image: IMG.steaks, premium: true },
  { name: n('Ассорти шашлыков', 'Кәуап ассортиі'), price: 24990, descKey: 'shashlik', image: IMG.shashlik, premium: true },
  { name: n('Том-ям'), price: 3990, descKey: 'tomyam', image: IMG.tomyam },
  { name: n('Дорадо от шефа'), price: 5990, descKey: 'dorado', image: IMG.dorado, premium: true },
  { name: n('Хачапури по-аджарски'), price: 2890, descKey: 'hachapuri', image: IMG.hachapuri },
];

export type { Locale };
