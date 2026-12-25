import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';

/**
 * Версия og-картинки — время её последнего изменения на диске. Соцсети (VK, Telegram,
 * Facebook…) кешируют превью по URL, а не по содержимому файла: без этого замена
 * `public/images/og-cover.jpg` никак не сказывалась бы на уже расшаренных ссылках,
 * и каждый раз пришлось бы вручную просить площадки перечитать страницу. Так URL
 * меняется сам при каждой замене файла — руками ничего бампать не нужно.
 */
let ogImageVersion = '';
try {
  const ogCoverPath = fileURLToPath(
    new URL('./public/images/og-cover.jpg', import.meta.url),
  );
  ogImageVersion = String(Math.round(statSync(ogCoverPath).mtimeMs));
} catch {
  // Файла ещё нет (например, при первой сборке пустого проекта) — версии не будет,
  // но сборка не должна из-за этого падать.
}

const metrikaId = process.env.NUXT_PUBLIC_METRIKA_ID || '';
if (metrikaId && !/^\d+$/.test(metrikaId)) throw new Error('NUXT_PUBLIC_METRIKA_ID: нужен номер счётчика, только цифры');

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  modules: ['@nuxt/fonts', '@nuxt/image', '@vueuse/nuxt'],

  devServer: { port: 3002 },

  image: {
    quality: 86,
    // без этого srcset содержит только однократные ширины и на ретине картинка мылит
    densities: [1, 2],
    // экраны шире 1536 тоже должны получать свой размер, иначе плитка галереи растягивается
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
      hd: 1920,
    },
  },

  // Имена компонентов без префикса папки: <BaseButton>, а не <UiBaseButton>.
  components: [{ path: '~/components', pathPrefix: false }],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      // иконки собраны из настоящего знака академии (public/images/logo-mark.png)
      link: [
        // .ico первым: старые краулеры и Яндекс.Вебмастер берут именно его
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon-16x16.png',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'theme-color', content: '#1A0B2E' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
    },
  },

  // `global: true` обязателен: в CSS шрифты подключены через переменные (--font-display),
  // из-за чего модуль не находит их автоматическим сканированием font-family.
  fonts: {
    defaults: { subsets: ['cyrillic', 'latin'] },
    families: [
      // крупные заголовки — Montserrat ExtraBold курсивом и капсом (выбор владельца), остальной текст — Manrope
      {
        name: 'Montserrat',
        provider: 'google',
        weights: [800],
        styles: ['italic'],
        global: true,
      },
      {
        name: 'Manrope',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
        global: true,
      },
    ],
  },

  // Без отдельных файлов данных: рядом с privacy.html появлялась бы папка privacy.
  experimental: { payloadExtraction: false },

  // Сайт статический. privacy.html, а не privacy/index.html: иначе GitHub Pages
  // уводит /privacy на /privacy/, а канонический адрес — без косой черты.
  nitro: {
    prerender: {
      autoSubfolderIndex: false,
      routes: ['/', '/privacy', '/sitemap.xml'],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://ffa-neo.ru',
      ogImageVersion,
      // Коды подтверждения прав из Яндекс.Вебмастера и Google Search Console.
      // Пустая строка = мета-тег не выводится, поэтому править код не нужно —
      // достаточно задать переменную окружения (см. README, «Поисковые системы»).
      yandexVerification: '',
      googleVerification: '',
      /** Номер счётчика Яндекс.Метрики. Пусто — счётчик не подключается вовсе. */
      metrikaId: '',
    },
  },
});
