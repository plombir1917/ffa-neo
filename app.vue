<script setup lang="ts">
const {
  public: { yandexVerification, googleVerification },
} = useRuntimeConfig();

// Подтверждение прав в Яндекс.Вебмастере и Google Search Console.
// Теги нужны на всех страницах и остаются в разметке навсегда: если убрать после
// проверки, права слетят при следующей перепроверке.
useHead({
  meta: [
    ...(yandexVerification
      ? [{ name: 'yandex-verification', content: yandexVerification }]
      : []),
    ...(googleVerification
      ? [{ name: 'google-site-verification', content: googleVerification }]
      : []),
  ],
});
</script>

<template>
  <SiteLoader />

  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>

  <CookieNotice />
</template>
