<script setup lang="ts">
import { locations, nav, site } from '~/data/site';

const year = new Date().getFullYear();
const socials = computed(() => site.socials.filter((s) => s.url));
</script>

<template>
  <!-- нижний отступ на мобильных, чтобы липкая панель с CTA не накрывала контакты -->
  <footer id="contacts" class="on-dark bg-neo-900 pb-20 lg:pb-0">
    <div
      class="container-neo grid gap-10 border-t border-white/12 pb-12 pt-16 lg:grid-cols-[1.2fr_0.7fr_1.1fr]"
    >
      <div>
        <!--
          Неоновый знак со свечением. У картинки нет прозрачности, поэтому её фон
          подогнан ровно под #210d3f (bg-neo-900) — стыка с подложкой футера не видно.
          Формат PNG (не JPEG): сжатие с потерями чуть уводит цвет фона от цели —
          на плоском тёмном фоне даже пара единиц разницы видна как прямоугольник.
          При смене фона футера картинку нужно подогнать под новый цвет заново.
          Годится только для тёмной подложки.
          `block` обязателен: у строчной картинки снизу остаётся место под выносные
          элементы шрифта, и отступ до текста получается больше заданного.
        -->
        <img
          src="/images/footer-logo.png"
          :alt="site.fullName"
          class="block h-auto w-full max-w-[17rem]"
          decoding="async"
        />
        <p class="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-white/60">
          {{ site.fullName }}. Тренируем детей с трёх лет в Липецке по методике,
          отточенной в Барселоне.
        </p>

        <a
          :href="site.phone.href"
          class="mt-6 inline-block text-2xl font-extrabold transition-colors hover:text-neo-200"
          >{{ site.phone.display }}</a
        >

        <p class="mt-1.5 text-sm text-white/50">
          {{ site.head.name }}, {{ site.head.role.toLowerCase() }}
        </p>
      </div>

      <nav aria-label="Разделы сайта">
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-white/40">
          Разделы
        </p>
        <ul class="mt-5 flex flex-col gap-2.5">
          <li v-for="item in nav" :key="item.href">
            <a
              :href="item.href"
              class="text-[0.9375rem] text-white/70 hover:text-white"
            >
              {{ item.label }}
            </a>
          </li>
          <li>
            <a
              href="#zapis"
              class="text-[0.9375rem] text-white/70 hover:text-white"
              >Записаться</a
            >
          </li>
        </ul>
      </nav>

      <div>
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-white/40">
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
              <span
                class="block text-[0.9375rem] text-white group-hover:text-neo-200"
              >
                {{ location.name }}
              </span>
              <span class="mt-0.5 block text-[0.9375rem] text-white/55">{{
                location.address
              }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container-neo">
      <div
        class="flex flex-col gap-3 border-t border-white/12 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between"
      >
        <p>© {{ year }} {{ site.fullName }}</p>
        <ul v-if="socials.length" class="flex">
          <li v-for="social in socials" :key="social.id">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener"
              class="text-sm font-bold uppercase tracking-[0.1em] text-white/65 underline underline-offset-4 hover:text-white"
              >{{ social.label }}</a
            >
          </li>
        </ul>
        <div class="flex flex-wrap gap-x-6 gap-y-2">
          <NuxtLink to="/privacy" class="hover:text-white">
            Политика обработки персональных данных
          </NuxtLink>
          <!-- TODO: добавить реквизиты организации, когда заказчик их пришлёт -->
          <p v-if="site.legal.entity">{{ site.legal.entity }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>
