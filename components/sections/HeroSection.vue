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
    -->
    <NuxtImg
      src="/images/hero-bg.jpg"
      alt="Фон"
      sizes="xs:100vw sm:100vw md:100vw lg:100vw xl:100vw hd:100vw"
      format="webp"
      quality="100"
      preload
      fetchpriority="high"
      class="absolute inset-0 h-full w-full object-cover object-[70%_center]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-r from-neo-950 via-neo-950/70 to-transparent"
      aria-hidden="true"
    />

    <!--
      Живая схема на затемнённой левой половине: лежит над фоном, но раньше
      контента в разметке, поэтому текст всегда рисуется поверх неё.
    -->
    <HeroTactics />

    <div class="container-neo relative py-28 md:py-32">
      <div class="max-w-xl">
        <!--
          Город и возраст — то, ради чего родитель и открывает страницу.
          Заголовок ниже слоган, поэтому конкретика вынесена сюда.
        -->
        <span class="eyebrow text-neo-200"
          >{{ site.city }} · Тренируем детей с 3-х лет</span
        >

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

        <ul
          v-reveal="200"
          class="mt-10 flex flex-col gap-3 text-sm text-white/60 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2"
        >
          <li
            v-for="(fact, i) in facts"
            :key="fact"
            class="sm:border-l sm:border-white/25 sm:pl-6"
            :class="i === 0 && 'sm:border-l-0 sm:pl-0'"
          >
            {{ fact }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
