<script setup lang="ts">
import { site } from '~/data/site';

const {
  public: { siteUrl, ogImageVersion },
} = useRuntimeConfig();

const base = siteUrl.replace(/\/$/, '');

const title =
  'Футбольная академия «НЕО» в Липецке — тренировки для детей с 3 лет';
const description =
  'Академия будущего «НЕО»: тренируем детей с 3 лет по методике, отточенной в Барселоне. ' +
  '3 площадки в Липецке, первое занятие бесплатно. Запись по телефону +7 (980) 252-27-61.';

/**
 * Отдельный кадр 1200×630: соцсети и поиск не любят тяжёлые картинки произвольных пропорций.
 * ?v= — версия из mtime файла (nuxt.config.ts): при замене картинки URL меняется сам,
 * и соцсети не показывают старую версию из своего кеша.
 */
const ogImage = `${base}/images/og-cover.jpg${ogImageVersion ? `?v=${ogImageVersion}` : ''}`;

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: `${base}/`,
  ogSiteName: site.fullName,
  ogLocale: 'ru_RU',
  ogImage,
  ogImageSecureUrl: ogImage,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  // 600, а не канонические 630: размер обязан совпадать с файлом, иначе клиент
  // резервирует место под другие пропорции и кадрирует превью по-своему
  ogImageHeight: 600,
  ogImageAlt: `${site.fullName} — тренировки для детей в ${site.city}е`,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
});

useHead({
  link: [{ rel: 'canonical', href: `${base}/` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(buildSchema({ siteUrl, description, ogImage })),
    },
  ],
});
</script>

<template>
  <HeroSection />
  <MarqueeStrip />
  <MethodSection />
  <AdvantagesSection />
  <ProgramsSection />
  <JourneySection />
  <CoachesSection />
  <!-- <GallerySection /> -->
  <LocationsSection />
  <FaqSection />
  <CtaSection />
  <MarqueeStrip />
</template>
