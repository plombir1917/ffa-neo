/**
 * Разметка Schema.org для поисковиков.
 *
 * Всё собрано в один `@graph`: сущности ссылаются друг на друга через `@id`,
 * поэтому Google и Яндекс видят не три независимых куска, а связанный граф —
 * организация, её площадки и страница, на которой всё это опубликовано.
 *
 * Правило: сюда попадает только то, что есть на странице и подтверждено данными
 * из `data/`. Придуманные отзывы и рейтинги — прямой путь к ручным санкциям.
 */
import { faq } from '~/data/journey';
import { locations, site } from '~/data/site';

type SchemaInput = {
  siteUrl: string;
  description: string;
  ogImage: string;
};

export function buildSchema({ siteUrl, description, ogImage }: SchemaInput) {
  const base = siteUrl.replace(/\/$/, '');
  const orgId = `${base}/#organization`;
  const siteId = `${base}/#website`;

  // Пустые соцсети отфильтровываем: sameAs с пустой строкой ломает валидацию.
  const sameAs = site.socials.map((s) => s.url).filter(Boolean);

  const organization = {
    '@type': 'SportsActivityLocation',
    '@id': orgId,
    name: site.fullName,
    alternateName: `Академия «${site.name}»`,
    description,
    url: `${base}/`,
    telephone: site.phone.raw,
    image: ogImage,
    logo: {
      '@type': 'ImageObject',
      url: `${base}/android-chrome-512x512.png`,
      width: 512,
      height: 512,
    },
    sport: 'Футбол',
    areaServed: {
      '@type': 'City',
      name: site.city,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressRegion: 'Липецкая область',
      addressCountry: 'RU',
      streetAddress: locations[0]!.address,
    },
    ...(sameAs.length ? { sameAs } : {}),
    ...(site.email ? { email: site.email } : {}),
    // Каждая площадка — отдельное место, у всех один и тот же телефон записи.
    location: locations.map((l) => ({
      '@type': 'Place',
      '@id': `${base}/#${l.id}`,
      name: l.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: l.address,
        addressLocality: site.city,
        addressRegion: 'Липецкая область',
        addressCountry: 'RU',
      },
      // Координаты те же, что у метки на карте площадок (data/site.ts).
      geo: {
        '@type': 'GeoCoordinates',
        latitude: l.coords[0],
        longitude: l.coords[1],
      },
      hasMap: yandexMapLink(l),
    })),
    // Пробное занятие — реальное предложение академии, оно же главный оффер страницы.
    makesOffer: {
      '@type': 'Offer',
      name: 'Первое пробное занятие',
      price: 0,
      priceCurrency: 'RUB',
      availability: 'https://schema.org/InStock',
      url: `${base}/#zapis`,
    },
  };

  const website = {
    '@type': 'WebSite',
    '@id': siteId,
    url: `${base}/`,
    name: site.fullName,
    inLanguage: 'ru-RU',
    publisher: { '@id': orgId },
  };

  const webPage = {
    '@type': 'WebPage',
    '@id': `${base}/#webpage`,
    url: `${base}/`,
    name: site.fullName,
    description,
    isPartOf: { '@id': siteId },
    about: { '@id': orgId },
    inLanguage: 'ru-RU',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: ogImage,
    },
  };

  // Блок вопросов на странице совпадает с этим списком один в один — иначе
  // разметка считается недостоверной и расширенный сниппет не покажут.
  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${base}/#faq`,
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, webPage, faqPage],
  };
}
