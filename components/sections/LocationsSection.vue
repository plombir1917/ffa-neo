<script setup lang="ts">
import { locations } from '~/data/site'
</script>

<template>
  <section id="locations" class="bg-paper-2 py-20 md:py-32" aria-labelledby="locations-title">
    <div class="container-neo">
      <div class="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[7fr_5fr]">
        <h2 id="locations-title" v-wipe class="section-title">Три адреса в&nbsp;Липецке</h2>
        <p v-reveal="120" class="section-sub lg:pb-2">
          Выбирайте ближайший. На манеже занимаемся и зимой, поэтому расписание не зависит от погоды.
        </p>
      </div>

      <ul class="mt-12 border-b border-ink/15 lg:mt-16">
        <li v-for="location in locations" :key="location.id" v-reveal class="border-t border-ink/15">
          <a
            :href="location.mapLink"
            target="_blank"
            rel="noopener"
            class="group relative grid gap-x-10 gap-y-3 py-8 transition-colors duration-300 lg:grid-cols-[minmax(0,12fr)_minmax(0,7fr)_minmax(0,8fr)] xl:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,4fr)] lg:items-center lg:py-12 lg:hover:text-white"
          >
            <!-- Заливка строки во всю ширину экрана под курсором -->
            <span
              class="absolute inset-y-0 left-1/2 hidden w-screen origin-bottom -translate-x-1/2 scale-y-0 bg-neo-600 transition-transform duration-500 ease-[var(--ease-quint)] group-hover:scale-y-100 group-focus-visible:scale-y-100 lg:block"
              aria-hidden="true"
            />
            <h3 class="relative font-display text-[min(5.6vw,1.75rem)] leading-[1.08] tracking-[-0.015em] lg:text-[2.2vw] xl:text-[clamp(1.5rem,2.5vw,2.25rem)]">{{ location.name }}</h3>
            <p class="relative text-lg font-semibold lg:text-base xl:text-lg">{{ location.address }}</p>
            <div class="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <p class="max-w-[34ch] leading-relaxed text-ink-soft transition-colors duration-300 lg:group-hover:text-white/80">
                {{ location.note }}
              </p>
              <span class="link-arrow text-neo-600 transition-colors duration-300 lg:group-hover:text-white">
                На карте
                <svg class="size-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7" /></svg>
              </span>
            </div>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
