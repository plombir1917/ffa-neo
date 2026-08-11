import tailwindcss from '@tailwindcss/vite';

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
      // одна гарнитура на весь сайт: заголовки 800, текст 400–600
      {
        name: 'Manrope',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
        global: true,
      },
    ],
  },

  // Кеширование главной включаем только в проде: в dev оно отдавало бы старый HTML
  // из .nuxt/cache и выглядело бы как «слетевшие стили».
  $production: {
    routeRules: {
      '/': { swr: 3600 },
    },
  },

  routeRules: {
    '/privacy': { prerender: true },
  },

  runtimeConfig: {
    telegramBotToken: '',
    telegramChatId: '',
    public: {
      siteUrl: 'https://ffa-neo.ru',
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
