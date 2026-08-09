<script setup lang="ts">
import { photos } from '~/data/photos';
import { locations, site } from '~/data/site';

const {
  public: { siteUrl },
} = useRuntimeConfig();

const title =
  'Футбольная академия «НЕО» в Липецке — тренировки для детей с 3 лет';
const description =
  'Академия будущего «НЕО»: тренируем детей с 3 лет по методике, отточенной в Барселоне. ' +
  '3 площадки в Липецке, первое занятие бесплатно. Запись по телефону +7 (980) 252-27-61.';

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: siteUrl,
  ogLocale: 'ru_RU',
  ogImage: `${siteUrl}${photos.cupCelebration.src}`,
  ogImageAlt: photos.cupCelebration.alt,
  twitterCard: 'summary_large_image',
});

useHead({
  link: [{ rel: 'canonical', href: siteUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SportsActivityLocation',
        name: site.fullName,
        description: description,
        url: siteUrl,
        telephone: site.phone.raw,
        image: `${siteUrl}${photos.cupCelebration.src}`,
        logo: `${siteUrl}/images/logo-mark.png`,
        areaServed: site.city,
        sport: 'Футбол',
        location: locations.map((l) => ({
          '@type': 'Place',
          name: l.name,
          address: {
            '@type': 'PostalAddress',
            streetAddress: l.address,
            addressLocality: site.city,
            addressCountry: 'RU',
          },
        })),
      }),
    },
  ],
});
</script>

<template>
  <HeroSection />
  <MarqueeStrip />
  <AdvantagesSection />
  <MethodSection />
  <ProgramsSection />
  <JourneySection />
  <CoachesSection />
  <!-- <GallerySection /> -->
  <LocationsSection />
  <FaqSection />
  <CtaSection />
  <MarqueeStrip />
</template>
