<script setup lang="ts">
import { coaches } from '~/data/coaches'
</script>

<template>
  <section id="coaches" class="py-24 md:py-32" aria-labelledby="coaches-title">
    <div class="container-neo">
      <div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          title-id="coaches-title"
          eyebrow="Тренеры"
          title="Люди, к которым ребёнок идёт на тренировку"
          subtitle="Тренер знает каждого в группе по имени и характеру — и разговаривает с родителями, а не только с детьми."
        />
        <BaseButton href="#zapis" variant="outline" class="shrink-0" arrow>
          Познакомиться на занятии
        </BaseButton>
      </div>

      <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(coach, i) in coaches"
          :key="coach.id"
          v-reveal="i * 90"
          class="group relative overflow-hidden rounded-[1.75rem]"
        >
          <PhotoSlot :src="coach.photo" :alt="coach.name" ratio="3/4" :hint="coach.photoHint" sizes="90vw sm:45vw lg:23vw" />

          <span
            v-if="coach.lead"
            class="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-neo-600"
          >Главный тренер</span>

          <!-- затемнение снизу, чтобы подпись читалась на любом фото -->
          <span
            class="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_top,rgba(20,8,42,0.92),transparent)]"
            aria-hidden="true"
          />

          <div class="absolute inset-x-0 bottom-0 p-5 text-white">
            <template v-if="coach.name">
              <p class="font-display text-lg font-bold">{{ coach.name }}</p>
              <p class="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-neo-200">
                {{ coach.role }}
              </p>
              <p
                v-if="coach.bio"
                class="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/75 opacity-0 transition-all duration-500 ease-[var(--ease-quint)] group-hover:max-h-40 group-hover:opacity-100"
              >
                {{ coach.bio }}
              </p>
            </template>

            <template v-else>
              <p class="font-display text-lg font-bold text-white/80">Скоро здесь будет тренер</p>
              <p class="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-neo-200">
                {{ coach.role }}
              </p>
            </template>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
