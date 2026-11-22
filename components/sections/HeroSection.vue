<script setup lang="ts">
import { site } from '~/data/site';

const facts = [
  'Три площадки в Липецке',
  'Крытые залы, занимаемся и зимой',
  'Группы по возрасту и уровню',
];
</script>

<template>
  <section
    id="top"
    class="on-dark relative flex min-h-dvh items-center overflow-hidden bg-neo-950"
  >
    <!--
      Фото уже сделано под текст слева: тёмная зона на левом крае встроена в саму
      картинку. object-position держит мальчика с мячом в кадре и на узких экранах,
      где cover обрезает лишнее по ширине; свой градиент поверх — подстраховка
      на случай такой обрезки, чтобы текст оставался читаемым в любом случае.

      sizes считает нужную ширину только от ширины блока (100vw), а секция —
      min-h-dvh на всю высоту экрана. На телефоне (узкий и высокий экран, а фото
      widescreen 1536×1024) object-cover тянет картинку по высоте куда сильнее, чем
      по ширине, и реальный масштаб получается заметно больше, чем даёт 100vw —
      отсюда и мыло на мобильном. На десктопе экран сам широкий, там 100vw достаточно.
      Поэтому на узких брейкпоинтах просим у IPX заведомо больше, чем ширина экрана.
    -->
    <NuxtImg
      src="/images/hero-bg.jpg"
      alt="Фон"
      sizes="xs:220vw sm:170vw md:140vw lg:100vw xl:100vw hd:100vw"
      format="webp"
      preload
      fetchpriority="high"
      class="absolute inset-0 h-full w-full object-cover object-[70%_center]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-r from-neo-950 via-neo-950/70 to-transparent"
      aria-hidden="true"
    />

    <div class="container-neo relative py-28 md:py-32">
      <div class="max-w-xl">
        <!--
          Город и возраст — то, ради чего родитель и открывает страницу.
          Заголовок ниже слоган, поэтому конкретика вынесена сюда.
        -->
        <p class="flex items-center gap-2 text-base font-semibold text-neo-200">
          <svg class="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
          {{ site.city }}, тренируем детей с&nbsp;3&nbsp;лет
        </p>

        <!--
          Заголовок набран строчными, а капс даёт CSS: скринридеры иначе читают
          такой текст по буквам, а в сниппете поиска он выглядит как крик.
          Трекинг чуть ослаблен: базовые -0.03em рассчитаны на смешанный регистр,
          в капсе буквы от этого слипаются.
        -->
        <h1
          v-reveal
          class="mt-6 max-w-[14ch] text-[clamp(2.5rem,1.4rem+4.8vw,4.5rem)] uppercase tracking-[-0.01em]"
        >
          <!-- неразрывный пробел: однобуквенный предлог не должен висеть в конце строки -->
          Футбол, с&nbsp;которого начинается
          <span class="text-neo-300">будущее</span>
        </h1>

        <p
          v-reveal="80"
          class="mt-6 max-w-lg text-lg leading-relaxed text-white/70"
        >
          Учим играть по методике, отточенной в Барселоне и приспособленной под
          менталитет русских людей.<br />Первое занятие бесплатное.
        </p>

        <div v-reveal="140" class="mt-8 flex flex-wrap gap-3">
          <BaseButton href="#zapis" variant="primary" size="lg"
            >Записаться на занятие</BaseButton
          >
          <BaseButton :href="site.phone.href" variant="ghost" size="lg">
            {{ site.phone.display }}
          </BaseButton>
        </div>

        <!--
          Галочки вместо вертикальных черт: при переносе строки черта оставалась
          в начале второй строки и выглядела ошибкой вёрстки.
        -->
        <ul
          v-reveal="200"
          class="mt-10 flex flex-col gap-2.5 text-[0.9375rem] text-white/75 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2.5 lg:w-max"
        >
          <li v-for="fact in facts" :key="fact" class="flex items-center gap-2">
            <svg class="size-4 shrink-0 text-neo-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
            {{ fact }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
