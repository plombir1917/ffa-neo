import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  modules: ['@nuxt/fonts', '@nuxt/image', '@vueuse/nuxt'],

  // Имена компонентов без префикса папки: <BaseButton>, а не <UiBaseButton>.
  components: [{ path: '~/components', pathPrefix: false }],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/images/logo.jpg' },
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
      // грузим только те начертания, которые реально встречаются в вёрстке
      { name: 'Unbounded', provider: 'google', weights: [600, 700], global: true },
      { name: 'Manrope', provider: 'google', weights: [400, 600, 700], global: true },
    ],
  },

  // Заявки уходят через /api/lead, поэтому нужен рантайм-сервер, а не чистая статика.
  nitro: {
    preset: 'node-server',
  },

  routeRules: {
    '/': { swr: 3600 },
    '/privacy': { prerender: true },
  },

  runtimeConfig: {
    telegramBotToken: '',
    telegramChatId: '',
    public: {
      siteUrl: 'https://ffa-neo.ru', // TODO: заменить на реальный домен
    },
  },
})
