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
  <section id="programs" class="py-20 md:py-32" aria-labelledby="programs-title">
    <div class="container-neo">
      <div class="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[7fr_5fr]">
        <h2 id="programs-title" v-wipe class="section-title">Три возраста, три разных футбола</h2>
        <p v-reveal="120" class="section-sub lg:pb-2">
          Занятие для трёхлетки и для десятилетнего устроено по-разному. Группу подбираем по
          возрасту и по тому, что ребёнок уже умеет.
        </p>
      </div>

      <!--
        Вкладки — сами фотографии: выбранная группа раскрывается, соседние видны рядом.
        Все кадры в разметке сразу, поэтому переключение ничего не догружает.
      -->
      <div
        class="mt-12 flex flex-col gap-2 lg:mt-16 lg:h-[36rem] lg:flex-row lg:gap-0"
        role="tablist"
        aria-label="Возрастные группы"
        @keydown="onKeydown"
      >
        <button
          v-for="(program, i) in programs"
          :id="`tab-${program.id}`"
          :key="program.id"
          :ref="(el) => { if (el) tabRefs[i] = el as HTMLButtonElement }"
          type="button"
          role="tab"
          :aria-selected="activeIndex === i"
          :aria-controls="`panel-${program.id}`"
          :tabindex="activeIndex === i ? 0 : -1"
          class="program-tab group on-dark relative overflow-hidden bg-neo-900 max-lg:rounded-card text-left transition-[height,flex-grow] duration-700 ease-[var(--ease-quint)] lg:h-full lg:basis-0"
          :class="activeIndex === i ? 'h-[25rem] lg:grow-[3]' : 'h-24 lg:grow'"
          @click="activeIndex = i"
        >
          <NuxtImg
            :src="program.photo.src"
            :alt="program.photo.alt"
            sizes="xs:130vw sm:100vw lg:62vw hd:60vw"
            format="webp"
            quality="82"
            loading="eager"
            class="absolute inset-0 h-full w-full object-cover transition-[scale,opacity] duration-700 ease-[var(--ease-quint)]"
            :class="[program.focal, activeIndex === i ? '' : 'opacity-55 group-hover:scale-[1.03] group-hover:opacity-80']"
          />
          <span
            class="absolute inset-x-0 -bottom-px h-3/5 bg-gradient-to-t from-neo-950/95 to-transparent"
            aria-hidden="true"
          />
          <span class="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 lg:inset-x-6 lg:bottom-6 xl:inset-x-7 lg:block">
            <span class="title-d block underline-offset-4 group-focus-visible:underline" :class="activeIndex !== i ? 'lg:text-xl xl:text-2xl' : 'lg:font-display lg:text-[2.75rem] lg:font-extrabold lg:uppercase lg:italic lg:leading-none'">{{ program.name }}</span>
            <span class="block whitespace-nowrap text-base font-semibold text-white/85 lg:mt-2">{{ program.age }}</span>
          </span>
        </button>
      </div>

      <div
        :id="`panel-${current.id}`"
        :key="current.id"
        role="tabpanel"
        :aria-labelledby="`tab-${current.id}`"
        class="panel-in mt-10 grid gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-[5fr_7fr]"
      >
        <div class="flex flex-col items-start justify-between gap-8">
          <p class="max-w-[34ch] text-xl font-semibold leading-snug lg:text-2xl">{{ current.lead }}</p>
          <div v-if="!current.stats.length">
            <p class="max-w-[42ch] text-ink-soft">
              Расписание и стоимость зависят от группы и площадки. Позвоните, подскажем свободные
              места и удобное время.
            </p>
            <BaseButton href="#zapis" variant="primary" size="lg" class="mt-5">Узнать расписание</BaseButton>
          </div>
        </div>

        <div>
          <ul>
            <li
              v-for="item in current.focus"
              :key="item.title"
              class="grid gap-x-8 gap-y-2 border-t border-ink/15 py-6 sm:grid-cols-[2fr_3fr] sm:items-baseline"
            >
              <h3 class="title-d">{{ item.title }}</h3>
              <p class="leading-relaxed text-ink-soft">{{ item.text }}</p>
            </li>
          </ul>

          <!-- Появится автоматически, когда в data/programs.ts заполнят stats -->
          <dl v-if="current.stats.length" class="grid grid-cols-2 gap-6 border-t border-ink/15 pt-6 sm:grid-cols-4">
            <div v-for="stat in current.stats" :key="stat.label">
              <dt class="text-sm text-ink-soft">{{ stat.label }}</dt>
              <dd class="title-d mt-1">{{ stat.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Кадры стыкуются по косой. Соседние заходят друг под друга на ширину среза, просвет между ними ровный. */
@media (min-width: 1024px) {
  .program-tab {
    --cut: 6rem;
    clip-path: polygon(var(--cut) 0, 100% 0, calc(100% - var(--cut)) 100%, 0 100%);
    margin-left: calc(0.75rem - var(--cut));
  }

  .program-tab:first-child {
    margin-left: 0;
    clip-path: polygon(0 0, 100% 0, calc(100% - var(--cut)) 100%, 0 100%);
  }

  .program-tab:last-child {
    clip-path: polygon(var(--cut) 0, 100% 0, 100% 100%, 0 100%);
  }
}

.panel-in {
  animation: panel-in 0.5s var(--ease-quint);
}

@keyframes panel-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
</style>
