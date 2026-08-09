<script setup lang="ts">
import { locations, nav, site } from '~/data/site'

const year = new Date().getFullYear()
const socials = computed(() => site.socials.filter((s) => s.url))
</script>

<template>
  <footer id="contacts" class="surface-dark on-dark relative overflow-hidden">
    <PitchPattern class="text-white" :opacity="0.05" />

    <div class="container-neo relative pb-28 pt-20 md:pb-14 md:pt-24">
      <div class="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <LogoMark />
          <p class="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            {{ site.fullName }}. Тренируем детей с 3 лет в {{ site.city }}е —
            по методике, отточенной в Барселоне.
          </p>

          <a
            :href="site.phone.href"
            class="mt-6 inline-block font-display text-2xl font-bold transition-colors hover:text-neo-200"
          >{{ site.phone.display }}</a>

          <p class="mt-2 text-sm text-white/50">
            {{ site.head.name }} — {{ site.head.role.toLowerCase() }}
          </p>

          <ul v-if="socials.length" class="mt-6 flex gap-3">
            <li v-for="social in socials" :key="social.id">
              <a
                :href="social.url"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/75 transition-colors hover:border-white/40 hover:text-white"
              >{{ social.label }}</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Разделы сайта">
          <p class="font-display text-sm font-bold uppercase tracking-[0.14em] text-white/40">
            Разделы
          </p>
          <ul class="mt-5 flex flex-col gap-3">
            <li v-for="item in nav" :key="item.href">
              <a :href="item.href" class="text-sm text-white/70 transition-colors hover:text-white">
                {{ item.label }}
              </a>
            </li>
            <li>
              <a href="#zapis" class="text-sm text-white/70 transition-colors hover:text-white">
                Записаться
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p class="font-display text-sm font-bold uppercase tracking-[0.14em] text-white/40">
            Площадки
          </p>
          <ul class="mt-5 flex flex-col gap-4">
            <li v-for="location in locations" :key="location.id">
              <a
                :href="location.mapLink"
                target="_blank"
                rel="noopener"
                class="group block"
              >
                <span class="block text-sm font-semibold text-white transition-colors group-hover:text-neo-200">
                  {{ location.name }}
                </span>
                <span class="mt-0.5 block text-sm text-white/55">{{ location.address }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between"
      >
        <p>© {{ year }} {{ site.fullName }}</p>
        <div class="flex flex-wrap gap-x-6 gap-y-2">
          <NuxtLink to="/privacy" class="transition-colors hover:text-white">
            Политика обработки персональных данных
          </NuxtLink>
          <!-- TODO: добавить реквизиты организации, когда заказчик их пришлёт -->
          <p v-if="site.legal.entity">{{ site.legal.entity }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>
