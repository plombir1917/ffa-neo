<script setup lang="ts">
import { coaches } from '~/data/coaches'

// Показываем только тех, о ком есть что сказать: имя и портрет. Три карточки
// «Скоро» с нарисованным полем выглядели незаконченным шаблоном, а не академией.
// Заполнят имя и фото в data/coaches.ts — тренер встанет в строку сам.
const ready = coaches.filter((c) => c.name && c.photo)
const lead = ready.find((c) => c.lead) ?? ready[0]
const team = ready.filter((c) => c !== lead)
</script>

<template>
  <section id="coaches" class="relative overflow-hidden py-20 md:py-28" aria-labelledby="coaches-title">
    <div class="container-neo">
      <!--
        Один тренер крупно, а не четыре одинаковых портрета в ряд. Родитель
        отдаёт ребёнка конкретному человеку, и лицо главного тренера — самое
        убедительное, что есть на странице после самих детей.
      -->
      <div v-if="lead" class="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div v-reveal class="coach-frame relative order-2 mx-auto w-full max-w-md lg:order-1 lg:mx-0">
          <PhotoSlot :photo="lead.photo" ratio="4/5" sizes="xs:92vw lg:36vw hd:36vw" />
        </div>

        <!-- На телефоне текст идёт первым: по заголовку сразу видно, о ком блок. -->
        <div class="order-1 lg:order-2">
          <h2 id="coaches-title" v-reveal class="section-title max-w-[12ch]">Кто тренирует</h2>
          <p v-reveal="60" class="section-sub mt-6">
            Тренер знает всех в группе по имени и разговаривает не только с детьми, но и с
            родителями.
          </p>

          <div v-reveal="120" class="mt-10 border-l-2 border-neo-600 pl-6">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-neo-600">{{ lead.role }}</p>
            <h3 class="mt-2 text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-extrabold tracking-[-0.02em]">
              {{ lead.name }}
            </h3>
            <p class="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-ink-soft">{{ lead.bio }}</p>
          </div>
        </div>
      </div>

      <!-- Остальные тренеры — строкой поменьше, когда у них появятся имя и фото. -->
      <ul v-if="team.length" class="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(coach, i) in team" :key="coach.id" v-reveal="i * 70">
          <PhotoSlot :photo="coach.photo" ratio="3/4" sizes="xs:92vw sm:45vw lg:22vw hd:22vw" />
          <p class="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-neo-600">{{ coach.role }}</p>
          <h3 class="mt-1.5 text-xl">{{ coach.name }}</h3>
          <p v-if="coach.bio" class="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">{{ coach.bio }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Глубина портрета: фирменная плашка сдвинута за фото, а под ним мягкий
   фиолетовый свет — снимок стоит над страницей, а не вклеен в неё. */
.coach-frame::before {
  content: '';
  position: absolute;
  inset: 1.5rem -1.5rem -1.5rem 1.5rem;
  border-radius: var(--radius-card);
  background: var(--color-neo-600);
  z-index: -1;
}

.coach-frame::after {
  content: '';
  position: absolute;
  inset: 20% -10% -12% 10%;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(124 58 237 / 0.35), transparent);
  filter: blur(30px);
  z-index: -2;
}

.coach-frame {
  isolation: isolate;
}

.coach-frame :deep(figure) {
  border-radius: var(--radius-card);
  box-shadow: 0 30px 60px -20px rgb(23 10 43 / 0.45);
}
</style>
