<script setup lang="ts">
import { photos } from '~/data/photos'

const points = [
  'Полная тренировка с группой, а не пятнадцать минут «посмотреть»',
  'После занятия тренер расскажет, что у ребёнка получается',
  'Решение принимаете потом, записываться дальше не обязательно',
]
</script>

<template>
  <section
    id="zapis"
    class="on-dark relative overflow-hidden bg-neo-600 py-20 md:py-32"
    aria-labelledby="cta-title"
  >
    <!-- Кубок в фирменном цвете: умножение только затемняет фиолетовый, белый текст остаётся читаемым -->
    <NuxtImg
      :src="photos.cupCelebration.src"
      alt=""
      sizes="xs:200vw sm:140vw lg:100vw hd:100vw"
      format="webp"
      quality="75"
      loading="lazy"
      class="drift absolute inset-0 size-full object-cover object-[60%_30%] opacity-70 mix-blend-multiply grayscale"
      aria-hidden="true"
    />

    <div class="container-neo relative grid items-start gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
      <div>
        <h2 id="cta-title" v-wipe class="text-[min(11vw,4.25rem)] leading-[1.02] lg:text-[clamp(3rem,5.4vw,5.125rem)]">
          Первое занятие бесплатное
        </h2>

        <p class="mt-7 max-w-[40ch] text-lg leading-relaxed text-white/90">
          Приходите и посмотрите изнутри, как всё устроено. Ребёнок тренируется, вы наблюдаете.
        </p>

        <ul class="mt-9 max-w-[36rem] border-t border-white/25">
          <li
            v-for="point in points"
            :key="point"
            class="border-b border-white/25 py-4 leading-relaxed text-white/90"
          >
            {{ point }}
          </li>
        </ul>
      </div>

      <div v-reveal="80" class="overflow-hidden rounded-card shadow-[0_30px_60px_-24px_rgb(23_10_43/0.6)]">
        <ContactCard />
      </div>
    </div>
  </section>
</template>
