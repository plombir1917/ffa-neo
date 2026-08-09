<script setup lang="ts">
import { programs } from '~/data/programs'

const activeIndex = ref(1)
const current = computed(() => programs[activeIndex.value]!)
const tabRefs = ref<HTMLButtonElement[]>([])

/** Стрелками ходим по вкладкам — как ожидает клавиатурная навигация по табам */
function onKeydown(event: KeyboardEvent) {
  const last = programs.length - 1
  let next = activeIndex.value

  if (event.key === 'ArrowRight') next = activeIndex.value === last ? 0 : activeIndex.value + 1
  else if (event.key === 'ArrowLeft') next = activeIndex.value === 0 ? last : activeIndex.value - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  else return

  event.preventDefault()
  activeIndex.value = next
  tabRefs.value[next]?.focus()
}
</script>

<template>
  <section id="programs" class="bg-paper-2 py-24 md:py-32" aria-labelledby="programs-title">
    <div class="container-neo">
      <SectionHeading
        title-id="programs-title"
        eyebrow="Программы"
        title="Три возраста — три разных футбола"
        subtitle="Занятие для трёхлетки и для десятилетнего устроено по-разному. Группа подбирается по возрасту и уровню, поэтому ребёнку не скучно и не страшно."
      />

      <div
        class="mt-10 flex gap-2 overflow-x-auto pb-1 hide-scrollbar"
        role="tablist"
        aria-label="Возрастные группы"
        @keydown="onKeydown"
      >
        <button
          v-for="(program, i) in programs"
          :key="program.id"
          :ref="(el) => { if (el) tabRefs[i] = el as HTMLButtonElement }"
          type="button"
          role="tab"
          :id="`tab-${program.id}`"
          :aria-selected="activeIndex === i"
          :aria-controls="`panel-${program.id}`"
          :tabindex="activeIndex === i ? 0 : -1"
          class="flex shrink-0 items-center gap-3 rounded-full border px-5 py-3 transition-all duration-300 ease-[var(--ease-quint)]"
          :class="
            activeIndex === i
              ? 'border-neo-600 bg-neo-600 text-white shadow-[0_14px_30px_-14px_rgba(76,16,162,0.8)]'
              : 'border-ink/10 bg-white text-ink hover:border-neo-400'
          "
          @click="activeIndex = i"
        >
          <span class="font-display text-sm font-bold">{{ program.name }}</span>
          <span
            class="rounded-full px-2.5 py-1 text-xs font-semibold"
            :class="activeIndex === i ? 'bg-white/20' : 'bg-ink/5 text-ink-soft'"
          >{{ program.age }}</span>
        </button>
      </div>

      <div
        :id="`panel-${current.id}`"
        role="tabpanel"
        :aria-labelledby="`tab-${current.id}`"
        class="mt-6 grid gap-8 rounded-[2rem] bg-white p-6 md:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-10"
      >
        <PhotoSlot :key="current.id" ratio="4/5" :hint="current.photoHint" sizes="90vw lg:30vw" />

        <div>
          <span class="eyebrow">{{ current.age }} · {{ current.name }}</span>
          <p class="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink-soft md:text-xl">
            {{ current.lead }}
          </p>

          <ul class="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <li v-for="item in current.focus" :key="item.title" class="border-t border-ink/8 pt-4">
              <span class="block font-display text-base font-bold">{{ item.title }}</span>
              <span class="mt-1.5 block text-sm leading-relaxed text-ink-soft">{{ item.text }}</span>
            </li>
          </ul>

          <!-- Появится автоматически, когда в data/programs.ts заполнят stats -->
          <dl v-if="current.stats.length" class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div v-for="stat in current.stats" :key="stat.label" class="rounded-2xl bg-paper-2 p-4">
              <dt class="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                {{ stat.label }}
              </dt>
              <dd class="mt-1.5 font-display text-lg font-bold">{{ stat.value }}</dd>
            </div>
          </dl>

          <div
            v-else
            class="mt-8 flex flex-col gap-4 rounded-2xl bg-neo-50 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <p class="max-w-[38ch] text-sm text-ink-soft">
              Расписание и стоимость зависят от группы и площадки — подскажем по телефону
              и подберём удобное время.
            </p>
            <BaseButton href="#zapis" variant="primary" class="shrink-0" arrow>
              Узнать расписание
            </BaseButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
