<script setup lang="ts">
import { locations } from '~/data/site'

const activeId = ref(locations[0]!.id)
const current = computed(() => locations.find((l) => l.id === activeId.value)!)

/** Карту грузим только по клику — тяжёлый сторонний iframe не должен тормозить первую загрузку */
const mapLoaded = ref(false)
watch(activeId, () => {
  mapLoaded.value = false
})
</script>

<template>
  <section id="locations" class="py-24 md:py-32" aria-labelledby="locations-title">
    <div class="container-neo">
      <SectionHeading
        title-id="locations-title"
        eyebrow="Площадки"
        title="Три площадки в Липецке"
        subtitle="Выбирайте ближайшую — тренировки идут круглый год, в том числе в крытом манеже."
      />

      <div class="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <ul v-reveal class="flex flex-col gap-3">
          <li v-for="(location, i) in locations" :key="location.id">
            <button
              type="button"
              class="flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ease-[var(--ease-quint)]"
              :class="
                activeId === location.id
                  ? 'border-neo-500 bg-neo-50 shadow-[var(--shadow-neo)]'
                  : 'border-ink/10 bg-white hover:border-neo-400/60'
              "
              :aria-pressed="activeId === location.id"
              @click="activeId = location.id"
            >
              <span
                class="grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors"
                :class="activeId === location.id ? 'bg-neo-600 text-white' : 'bg-neo-100 text-neo-600'"
              >
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2c-4 0-7 3-7 7 0 5.3 7 13 7 13s7-7.7 7-13c0-4-3-7-7-7Z" stroke="currentColor" stroke-width="1.8" />
                  <circle cx="12" cy="9" r="2.4" fill="currentColor" />
                </svg>
              </span>

              <span class="flex-1">
                <span class="block font-display text-base font-bold">{{ location.name }}</span>
                <span class="mt-1 block text-sm text-ink-soft">{{ location.address }}</span>
                <span class="mt-2 block text-xs leading-relaxed text-ink-muted">{{ location.note }}</span>
              </span>

              <span class="font-display text-xs font-bold text-ink-muted">0{{ i + 1 }}</span>
            </button>
          </li>
        </ul>

        <div v-reveal="100" class="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] bg-neo-950">
          <iframe
            v-if="mapLoaded && current.mapEmbed"
            :key="current.id"
            :src="current.mapEmbed"
            class="h-full w-full border-0"
            :title="`Карта: ${current.name}`"
            loading="lazy"
            allowfullscreen
          />

          <template v-else>
            <PitchPattern class="text-white" :opacity="0.12" />
            <div class="relative flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
              <span class="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-white">
                <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2c-4 0-7 3-7 7 0 5.3 7 13 7 13s7-7.7 7-13c0-4-3-7-7-7Z" stroke="currentColor" stroke-width="1.7" />
                  <circle cx="12" cy="9" r="2.4" fill="currentColor" />
                </svg>
              </span>

              <span class="text-white">
                <span class="block font-display text-xl font-bold">{{ current.name }}</span>
                <span class="mt-1.5 block text-sm text-white/65">{{ current.address }}</span>
              </span>

              <div class="flex flex-wrap justify-center gap-3">
                <BaseButton
                  v-if="current.mapEmbed"
                  variant="light"
                  @click="mapLoaded = true"
                >
                  Показать карту
                </BaseButton>
                <BaseButton
                  :href="current.mapLink"
                  variant="ghost"
                  target="_blank"
                  rel="noopener"
                  arrow
                >
                  Открыть в Яндекс.Картах
                </BaseButton>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
