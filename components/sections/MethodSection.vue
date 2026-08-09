<script setup lang="ts">
const principles = [
  {
    title: 'Короткий пас и движение',
    text: 'Игра строится через передачу и открывание, а не через силу и длинный вынос.',
  },
  {
    title: 'Решение важнее удара',
    text: 'Ребёнок учится смотреть на поле и выбирать действие — этот навык остаётся навсегда.',
  },
  {
    title: 'Дисциплина и режим',
    text: 'Регулярность, разминка, работа над ошибками — то, что делает талант результатом.',
  },
]
</script>

<template>
  <section id="about" class="py-24 md:py-32" aria-labelledby="about-title">
    <div class="container-neo grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <div v-reveal class="relative order-2 lg:order-1">
        <PhotoSlot ratio="4/5" hint="фото: тренер объясняет схему детям" sizes="92vw lg:44vw" />

        <div
          class="absolute -right-3 bottom-8 max-w-[15rem] rounded-2xl bg-white p-5 shadow-[var(--shadow-neo-lg)] md:-right-8"
        >
          <div class="flex items-center gap-2">
            <span class="flex h-4 w-6 overflow-hidden rounded-[3px]" aria-hidden="true">
              <span class="h-full w-1/3 bg-[#aa1a35]" />
              <span class="h-full w-1/3 bg-[#ffd400]" />
              <span class="h-full w-1/3 bg-[#aa1a35]" />
            </span>
            <svg class="h-3.5 w-3.5 text-ink-muted" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span class="flex h-4 w-6 flex-col overflow-hidden rounded-[3px]" aria-hidden="true">
              <span class="h-1/3 w-full bg-white ring-1 ring-inset ring-black/5" />
              <span class="h-1/3 w-full bg-[#0039a6]" />
              <span class="h-1/3 w-full bg-[#d52b1e]" />
            </span>
          </div>
          <p class="mt-3 text-sm font-semibold leading-snug">
            Испанская школа, адаптированная под наши условия
          </p>
        </div>
      </div>

      <div class="order-1 lg:order-2">
        <SectionHeading
          title-id="about-title"
          eyebrow="О методике"
          title="Барселона научила играть. Мы научили это работать здесь"
          subtitle="Мы взяли подход, по которому растут футболисты в Европе, и пересобрали его под наш климат, расписание семей и характер детей."
        />

        <ul class="mt-10 flex flex-col divide-y divide-ink/8 border-y border-ink/8">
          <li
            v-for="(item, i) in principles"
            :key="item.title"
            v-reveal="i * 90"
            class="group flex items-start gap-5 py-6"
          >
            <span
              class="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-neo-100 font-display text-xs font-bold text-neo-600 transition-colors group-hover:bg-neo-600 group-hover:text-white"
            >
              {{ i + 1 }}
            </span>
            <span>
              <span class="block font-display text-lg font-bold">{{ item.title }}</span>
              <span class="mt-1.5 block text-sm leading-relaxed text-ink-soft">{{ item.text }}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
