<script setup lang="ts">
import { site } from '~/data/site'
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
    class="on-dark relative overflow-hidden bg-neo-950 py-20 md:py-28"
    aria-labelledby="cta-title"
  >
    <!--
      Фон — живой кадр, а не нарисованное поле: дети с тренером поднимают кубок.
      Это то, ради чего родитель записывает ребёнка, и последнее, что он видит
      перед формой. Вуаль гуще слева, где текст, и тоньше справа, где форма
      стоит своей подложкой.
    -->
    <NuxtImg
      :src="photos.cupCelebration.src"
      alt=""
      sizes="xs:200vw md:100vw"
      format="webp"
      quality="75"
      loading="eager"
      class="absolute inset-0 h-full w-full object-cover object-[center_35%]"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 bg-gradient-to-r from-neo-950 via-neo-950/75 to-neo-950/25"
      aria-hidden="true"
    />
    <div class="grain" aria-hidden="true" />

    <div class="container-neo relative grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      <div v-reveal>
        <h2 id="cta-title" class="max-w-[12ch] text-[clamp(2.125rem,1.3rem+3.4vw,3.5rem)]">
          Первое занятие бесплатное
        </h2>

        <p class="section-sub mt-5">
          Приходите и посмотрите изнутри, как всё устроено. Ребёнок тренируется, вы наблюдаете.
        </p>

        <ul class="mt-9 border-t border-white/20">
          <li
            v-for="point in points"
            :key="point"
            class="border-b border-white/20 py-4 text-[0.9375rem] leading-relaxed text-white/70"
          >
            {{ point }}
          </li>
        </ul>

        <p class="mt-8 text-sm text-white/50">Удобнее позвонить?</p>
        <a
          :href="site.phone.href"
          class="mt-1 inline-block text-3xl font-extrabold tracking-[-0.02em] transition-colors hover:text-neo-200"
        >{{ site.phone.display }}</a>
      </div>

      <div v-reveal="80" class="shadow-[0_40px_90px_-20px_rgb(0_0_0/0.6)]">
        <LeadForm source="Блок «Первое занятие бесплатное»" />
      </div>
    </div>
  </section>
</template>
