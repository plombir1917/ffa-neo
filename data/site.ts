/**
 * Общие данные академии: контакты, площадки, навигация.
 * Здесь правится весь «фактический» контент сайта — компоненты его только показывают.
 *
 * Всё, что помечено TODO, взято не из проверенных источников — заменить перед публикацией.
 */

export const site = {
  name: 'НЕО',
  fullName: 'Футбольная академия будущего «НЕО»',
  tagline: 'Футбольная академия будущего',
  slogan: 'Стань чемпионом',
  city: 'Липецк',

  phone: {
    display: '+7 (980) 252-27-61',
    href: 'tel:+79802522761',
    raw: '+79802522761',
  },

  /** Главный тренер — по данным сообщества академии */
  head: {
    name: 'Илья Николаевич',
    role: 'Главный тренер академии',
  },

  /** TODO: указать реальные ссылки на соцсети. Пустая строка = блок не показывается. */
  socials: [
    { id: 'vk', label: 'ВКонтакте', url: '' },
    { id: 'telegram', label: 'Telegram', url: '' },
    { id: 'whatsapp', label: 'WhatsApp', url: '' },
  ],

  /** TODO: подтвердить почту академии */
  email: '',

  legal: {
    // TODO: заполнить реквизиты оператора персональных данных (нужны для политики и футера)
    entity: '',
    inn: '',
  },
} as const

export type Location = {
  id: string
  name: string
  address: string
  note: string
  /** TODO: вставить ссылку-эмбед конкретной точки из Яндекс.Карт */
  mapEmbed: string
  mapLink: string
}

export const locations: Location[] = [
  {
    id: 'europeisky',
    name: 'Манеж «Европейский»',
    address: 'ул. Леонтьева Кривенкова, 28',
    note: 'Крытый манеж — тренировки идут круглый год, независимо от погоды.',
    mapEmbed: '',
    mapLink: 'https://yandex.ru/maps/?text=Липецк, улица Леонтьева Кривенкова, 28',
  },
  {
    id: 'lgtu',
    name: 'Спорткомплекс ЛГТУ',
    address: 'ул. Московская, 30',
    note: 'Профессиональное покрытие и раздевалки, удобный подъезд и парковка.',
    mapEmbed: '',
    mapLink: 'https://yandex.ru/maps/?text=Липецк, улица Московская, 30',
  },
  {
    id: 'internacionalnaya',
    name: 'Площадка на Интернациональной', // TODO: уточнить официальное название площадки
    address: 'ул. Интернациональная, 5',
    note: 'Ближайшая площадка для тех, кто живёт в центре города.',
    mapEmbed: '',
    mapLink: 'https://yandex.ru/maps/?text=Липецк, улица Интернациональная, 5',
  },
]

export const nav = [
  { label: 'О нас', href: '#about' },
  { label: 'Программы', href: '#programs' },
  { label: 'Тренеры', href: '#coaches' },
  { label: 'Площадки', href: '#locations' },
  { label: 'Вопросы', href: '#faq' },
] as const
