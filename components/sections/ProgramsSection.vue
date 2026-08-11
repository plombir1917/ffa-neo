<script setup lang="ts">
import { programs } from '~/data/programs'

const activeIndex = ref(1)
const current = computed(() => programs[activeIndex.value]!)
const tabRefs = ref<HTMLButtonElement[]>([])

/** Стрелками ходим по вкладкам, как ожидает клавиатурная навигация по табам */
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
  <section id="programs" class="py-20 md:py-28" aria-labelledby="programs-title">
    <div class="container-neo">
      <SectionHeading
        title-id="programs-title"
        eyebrow="Программы"
        title="Три возраста, три разных футбола"
        subtitle="Занятие для трёхлетки и для десятилетнего устроено по-разному. Группу подбираем по возрасту и по тому, что ребёнок уже умеет."
      />

      <div
        class="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-b-2 border-ink/10"
        role="tablist"
        aria-label="Возрастные группы"
        @keydown="onKeydown"
      >
        <button
          v-for="(program, i) in programs"
          :key="program.id"
          :id="`tab-${program.id}`"
          :ref="(el) => { if (el) tabRefs[i] = el as HTMLButtonElement }"
          type="button"
          role="tab"
          :aria-selected="activeIndex === i"
          :aria-controls="`panel-${program.id}`"
          :tabindex="activeIndex === i ? 0 : -1"
          class="-mb-0.5 border-b-2 pb-4 text-left transition-colors"
          :class="activeIndex === i ? 'border-neo-600 text-ink' : 'border-transparent text-ink-muted hover:text-ink'"
          @click="activeIndex = i"
        >
          <span class="block text-2xl font-extrabold">{{ program.name }}</span>
          <span class="mt-1 block text-sm">{{ program.age }}</span>
        </button>
      </div>

      <div
        :id="`panel-${current.id}`"
        role="tabpanel"
        :aria-labelledby="`tab-${current.id}`"
        class="mt-10 grid items-start gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"
      >
        <!--
          Отрисованы кадры всех групп, а не только активной: скрытая через v-show
          картинка всё равно попадает в DOM и грузится вместе с остальными, пока
          висит заставка. С v-if в разметке был бы только активный кадр, и при
          переключении вкладки фото качалось бы на глазах у человека.
          Обёртка нужна, чтобы три слота заняли одну ячейку сетки, а не три.
        -->
        <div>
          <PhotoSlot
            v-for="(program, i) in programs"
            v-show="activeIndex === i"
            :key="program.id"
            :photo="program.photo"
            ratio="4/5"
            :hint="program.photoHint"
            sizes="xs:92vw lg:30vw hd:30vw"
          />
        </div>

        <div>
          <p class="max-w-[54ch] text-xl leading-snug">{{ current.lead }}</p>

          <ul class="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-3">
            <li v-for="item in current.focus" :key="item.title" class="border-t-2 border-neo-600 pt-4">
              <h3 class="text-lg">{{ item.title }}</h3>
              <p class="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{{ item.text }}</p>
            </li>
          </ul>

          <!-- Появится автоматически, когда в data/programs.ts заполнят stats -->
          <dl v-if="current.stats.length" class="mt-10 grid grid-cols-2 gap-px bg-ink/15 sm:grid-cols-4">
            <div v-for="stat in current.stats" :key="stat.label" class="bg-paper p-4">
              <dt class="text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                {{ stat.label }}
              </dt>
              <dd class="mt-1 text-xl font-bold">{{ stat.value }}</dd>
            </div>
          </dl>

          <div
            v-else
            class="mt-10 flex flex-col gap-4 border-l-2 border-neo-600 bg-paper-2 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <p class="max-w-[42ch] text-[0.9375rem] text-ink-soft">
              Расписание и стоимость зависят от группы и площадки. Позвоните, подскажем свободные
              места и удобное время.
            </p>
            <BaseButton href="#zapis" variant="primary" class="shrink-0">Узнать расписание</BaseButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
