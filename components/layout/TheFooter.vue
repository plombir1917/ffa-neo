<script setup lang="ts">
import { locations, nav, site } from '~/data/site';

const { enabled: metrika, open: cookieOpen } = useMetrika();

const year = new Date().getFullYear();
const socials = computed(() => site.socials.filter((s) => s.url));
</script>

<template>
  <!-- нижний отступ на мобильных, чтобы липкая панель с CTA не накрывала контакты -->
  <footer id="contacts" class="on-dark bg-neo-900 pb-20 lg:pb-0">
    <div
      class="container-neo grid gap-10 pb-14 pt-16 md:grid-cols-2 lg:grid-cols-[6fr_2fr_4fr] lg:pt-24"
    >
      <div>
        <!--
          Неоновый знак со свечением. У картинки нет прозрачности, поэтому её фон
          подогнан ровно под #210d3f (bg-neo-900) — стыка с подложкой футера не видно.
          Формат WebP без потерь (не JPEG): сжатие с потерями чуть уводит цвет фона от цели —
          на плоском тёмном фоне даже пара единиц разницы видна как прямоугольник.
          При смене фона футера картинку нужно подогнать под новый цвет заново.
          Годится только для тёмной подложки.
          `block` обязателен: у строчной картинки снизу остаётся место под выносные
          элементы шрифта, и отступ до текста получается больше заданного.
        -->
        <img
          src="/images/footer-logo.webp"
          fetchpriority="low"
          :alt="site.fullName"
          class="block h-auto w-full max-w-[17rem]"
          decoding="async"
        />
        <p class="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-white/70">
          {{ site.fullName }}. Липецк, дети с трёх лет.
        </p>

        <a
          :href="site.phone.href"
          class="phone-d mt-6 inline-block hover:text-neo-200"
          >{{ site.phone.display }}</a
        >

        <p class="mt-1.5 text-sm text-white/65">
          {{ site.head.name }}, {{ site.head.role.toLowerCase() }}
        </p>
      </div>

      <!-- на телефоне те же ссылки в меню -->
      <nav aria-label="Разделы сайта" class="max-md:hidden">
        <p class="font-semibold text-white/70">
          Разделы
        </p>
        <ul class="mt-4 flex flex-col gap-1">
          <li v-for="item in nav" :key="item.href">
            <a
              :href="item.href"
              class="inline-block py-1 text-[0.9375rem] text-white/70 hover:text-white"
            >
              {{ item.label }}
            </a>
          </li>
          <li>
            <a
              href="#zapis"
              class="inline-block py-1 text-[0.9375rem] text-white/70 hover:text-white"
              >Записаться</a
            >
          </li>
        </ul>
      </nav>

      <div>
        <p class="font-semibold text-white/70">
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
              <span class="mt-0.5 block text-[0.9375rem] text-white/65">{{
                location.address
              }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Слоган академии закрывает страницу. Размер подобран так, чтобы строка встала ровно по сетке -->
    <p
      class="container-neo font-display text-[7.4vw] leading-none tracking-[-0.015em] text-neo-300 min-[1360px]:text-[6.8rem]"
    >
      <span class="block whitespace-nowrap">{{ site.slogan }}</span>
    </p>

    <div class="container-neo">
      <div
        class="mt-10 grid gap-x-10 gap-y-4 border-t border-white/12 py-7 text-sm text-white/65 lg:grid-cols-[6fr_2fr_4fr]"
      >
        <div>
          <p>© {{ year }} {{ site.fullName }}</p>
          <p v-if="site.legal.entity" class="mt-1 max-w-[56ch]">
            {{ site.legal.entity }}, ИНН {{ site.legal.inn }}
          </p>
        </div>
        <ul v-if="socials.length" class="flex gap-6">
          <li v-for="social in socials" :key="social.id">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener"
              class="-my-1.5 inline-block py-1.5 font-semibold text-white underline underline-offset-4 hover:text-neo-200"
              >{{ social.label === 'ВК' ? 'ВКонтакте' : social.label }}</a
            >
          </li>
        </ul>
        <div class="flex flex-col items-start gap-y-3">
          <NuxtLink to="/privacy" class="-my-1.5 inline-block py-1.5 hover:text-white">
            Политика обработки персональных данных
          </NuxtLink>
          <button
            v-if="metrika"
            type="button"
            class="-my-1.5 cursor-pointer py-1.5 hover:text-white"
            @click="cookieOpen = true"
          >
            Настройки cookie
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
