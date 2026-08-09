<script setup lang="ts">
import { advantages } from '~/data/advantages'

const paths: Record<string, string> = {
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20a7 7 0 0 1 14 0',
  method: 'M4 6h9M4 12h16M4 18h11M17 4l3 3-3 3',
  care: 'M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z',
  parents: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17.5 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 19a6 6 0 0 1 12 0M15.5 19a4 4 0 0 1 5.5-3.7',
}
</script>

<template>
  <section id="advantages" class="bg-paper-2 py-24 md:py-32" aria-labelledby="advantages-title">
    <div class="container-neo grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          title-id="advantages-title"
          eyebrow="Почему НЕО"
          title="Академия, которой родители доверяют детей"
          subtitle="Мы отвечаем не только за технику удара. Ребёнок приходит к нам маленьким и растёт рядом с тренером, который его знает."
        />
        <BaseButton href="#zapis" variant="outline" class="mt-8" arrow>
          Записаться на пробное
        </BaseButton>
      </div>

      <ul class="grid gap-4 sm:grid-cols-2">
        <li
          v-for="(item, i) in advantages"
          :key="item.num"
          v-reveal="i * 90"
          class="card card-hover flex flex-col p-7"
        >
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-neo-100 text-neo-600">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                :d="paths[item.icon]"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>

          <span class="mt-6 font-display text-[11px] font-bold tracking-[0.18em] text-neo-500">
            {{ item.num }}
          </span>
          <h3 class="mt-2 font-display text-xl font-bold">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-ink-soft">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
