<script setup lang="ts">
import { photos } from '~/data/photos';

const principles = [
  {
    title: 'Играем через пас',
    text: 'Не выносим мяч подальше, а ищем открытого партнёра. Так учат в Испании, и в детском возрасте это работает лучше всего.',
  },
  {
    title: 'Сначала думать, потом бить',
    text: 'На тренировке постоянно возникают ситуации, где надо выбрать: обвести, отдать или подождать. Выбирает ребёнок, а не тренер за него.',
  },
  {
    title: 'Режим важнее таланта',
    text: 'Разминка, регулярность, разбор ошибок. Скучная часть, без которой техника не закрепляется.',
  },
];
</script>

<template>
  <section
    id="about"
    class="bg-paper-2 py-20 md:py-28"
    aria-labelledby="about-title"
  >
    <div
      class="container-neo grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
    >
      <div v-reveal class="order-2 lg:order-1">
        <PhotoSlot
          :photo="photos.coachTactics"
          ratio="4/5"
          sizes="xs:92vw lg:38vw hd:38vw"
        />
        <p
          class="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-ink-muted"
        >
          Разбор игровой ситуации, группа 6–9 лет
        </p>
      </div>

      <div class="order-1 lg:order-2">
        <SectionHeading
          title-id="about-title"
          eyebrow="Методика"
          title="Барселонская школа, приспособленная под наш менталитет"
          subtitle="Мы не копируем чужую программу дословно. От испанской школы взяли принципы игры, всё остальное собрали под то, как живут и тренируются дети в Липецке."
        />

        <ul class="mt-10 border-t border-ink/15">
          <li
            v-for="(item, i) in principles"
            :key="item.title"
            v-reveal="i * 70"
            class="border-b border-ink/15 py-6"
          >
            <h3 class="text-xl">{{ item.title }}</h3>
            <p
              class="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-ink-soft"
            >
              {{ item.text }}
            </p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
