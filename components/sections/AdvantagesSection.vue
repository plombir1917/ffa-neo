<script setup lang="ts">
import { advantages } from '~/data/advantages'
</script>

<template>
  <!--
    Заголовок слева, доводы справа в два столбца. Раньше блок был ещё одним рядом
    из четырёх колонок с фиолетовой чертой — так же выглядели программы, шаги и
    площадки, и страница сливалась в одну ленту одинаковых колонок.
  -->
  <section id="advantages" class="py-20 md:py-28" aria-labelledby="advantages-title">
    <div class="container-neo grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div v-reveal class="lg:sticky lg:top-28 lg:self-start">
        <h2 id="advantages-title" class="section-title max-w-[11ch]">Почему сюда возвращаются</h2>
      </div>

      <ul class="grid gap-x-12 sm:grid-cols-2">
        <li
          v-for="(item, i) in advantages"
          :key="item.title"
          v-reveal="(i % 2) * 60"
          class="border-t border-ink/15 py-7 sm:py-8"
        >
          <h3 class="text-2xl">{{ item.title }}</h3>
          <p class="mt-3 text-base leading-relaxed text-ink-soft">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
