<script setup lang="ts">
import { photos } from '~/data/photos'
</script>

<template>
  <section
    id="zapis"
    class="on-dark relative overflow-hidden bg-neo-600 py-16 md:py-32"
    aria-labelledby="cta-title"
  >
    <!-- Кубок в фирменном цвете: умножение только затемняет фиолетовый, белый текст остаётся читаемым -->
    <NuxtImg
      :src="photos.cupCelebration.src"
      alt=""
      sizes="xs:200vw sm:140vw lg:100vw hd:100vw"
      format="webp"
      quality="75"
      loading="eager"
      fetchpriority="low"
      class="drift absolute inset-0 size-full object-cover object-[60%_30%] opacity-70 mix-blend-multiply grayscale"
      aria-hidden="true"
    />

    <div class="container-neo relative grid gap-10 lg:items-center lg:grid-cols-[7fr_5fr] lg:gap-16">
      <h2 id="cta-title" v-wipe class="text-[min(11vw,4.25rem)] leading-[1.02] lg:text-[clamp(3rem,5.4vw,5.125rem)]">
        Первое занятие бесплатное
      </h2>

      <div v-reveal="80" class="overflow-hidden rounded-card shadow-[0_30px_60px_-24px_rgb(23_10_43/0.6)]">
        <ContactCard />
      </div>
    </div>
  </section>
</template>
