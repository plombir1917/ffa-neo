<script setup lang="ts">
import { site } from '~/data/site';

const facts = [
  'Дети с\u00A03\u00A0лет',
  'Три площадки',
  'Занимаемся и\u00A0зимой',
  'Группы по\u00A0возрасту',
];
</script>

<template>
  <section
    id="top"
    class="on-dark relative flex flex-col min-h-[calc(100svh+var(--under-bar))] [--extra:clamp(0px,100svh-29rem-46.1vw,17rem)] sm:[--extra:clamp(0px,100svh-54rem,25rem)] overflow-hidden bg-neo-950"
  >
    <!--
      Фото уже сделано под текст слева: тёмная зона на левом крае встроена в саму
      картинку. object-position держит мальчика с мячом в кадре и на узких экранах,
      где cover обрезает лишнее по ширине; свой градиент поверх — подстраховка
      на случай такой обрезки, чтобы текст оставался читаемым в любом случае.

      sizes считает нужную ширину только от ширины блока (100vw), а секция —
      min-h-dvh на всю высоту экрана. На телефоне (узкий и высокий экран, а фото
      widescreen 1536×1024) object-cover тянет картинку по высоте куда сильнее, чем
      по ширине, и реальный масштаб получается заметно больше, чем даёт 100vw —
      отсюда и мыло на мобильном. На десктопе экран сам широкий, там 100vw достаточно.
      Поэтому на узких брейкпоинтах просим у IPX заведомо больше, чем ширина экрана.
    -->
    <NuxtImg
      src="/images/hero-bg-v3.jpg"
      alt="Фон"
      sizes="xs:220vw sm:170vw md:140vw lg:100vw xl:100vw hd:100vw"
      format="webp"
      preload
      fetchpriority="high"
      class="hero-settle absolute inset-x-0 top-0 origin-bottom lg:origin-center h-[calc(27rem+var(--extra))] w-full object-cover object-[76%_center] sm:h-[calc(34rem+var(--extra))] lg:h-full lg:object-[70%_center] lg:[@media(min-aspect-ratio:11/5)]:object-[70%_22%]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-neo-950 via-neo-950/70 to-transparent lg:block"
      aria-hidden="true"
    />

    <!--
      Телефон: кадр стоит сверху, лицо и мяч открыты, текст начинается ниже по тёмному.
      На высоком экране кадр растёт на --extra, чтобы первый экран заполнял его целиком.
      Панель Safari прозрачная, под ней видно страницу: блок тянется под неё на --under-bar (main.css),
      а его содержимое заканчивается на svh, над панелью. Иначе из-под неё выглядывала белая секция.
      Десктоп: низ кадра уходит в тень, чтобы строка с фактами читалась поверх газона.
    -->
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-[calc(27.1rem+var(--extra))] bg-gradient-to-t from-neo-950 from-[4%] via-neo-950/75 via-[38%] to-neo-950/10 to-[72%] sm:h-[calc(34.1rem+var(--extra))] lg:hidden"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-neo-950 via-neo-950/50 to-transparent lg:block"
      aria-hidden="true"
    />

    <div class="container-neo relative flex flex-1 flex-col pb-9 pt-[calc(12.75rem+var(--extra))] sm:pt-[calc(19rem+var(--extra))] lg:justify-center lg:pb-8 lg:pt-24">
      <!-- без v-reveal: на низком экране кнопка попадала под порог появления и пряталась до прокрутки -->
      <h1
        class="text-[min(11.3vw,4.25rem)] leading-[1.02] lg:text-[clamp(3rem,min(5.8vw,10.4dvh),6.75rem)]"
      >
        <!-- строки разбиты вручную: на каждой своё слово, ничего не висит -->
        <span class="hero-line"><span>Футбол,</span></span>
        <span class="hero-line"><span>с&nbsp;которого</span></span>
        <span class="hero-line"><span>начинается</span></span>
        <span class="hero-line text-neo-300"><span>будущее</span></span>
      </h1>

      <p class="hero-in mt-5 text-lg font-semibold text-white lg:mt-6 lg:text-xl">Первое занятие бесплатное</p>

      <div class="hero-in mt-6 flex flex-wrap [--step:1] gap-3 lg:mt-7">
        <BaseButton href="#zapis" variant="light" size="lg" class="max-sm:w-full">Записаться на тренировку</BaseButton>
        <!-- на телефоне звонок уже есть в шапке -->
        <BaseButton :href="site.phone.href" variant="ghost" size="lg" class="max-sm:hidden">
          {{ site.phone.display }}
        </BaseButton>
      </div>
    </div>

    <div class="container-neo relative pb-(--under-bar)">
      <ul class="hero-in grid grid-cols-2 [--step:2] gap-x-6 gap-y-3 border-t border-white/20 py-5 text-sm font-medium text-white/80 lg:grid-cols-4 lg:py-6 lg:text-[0.9375rem]">
        <li v-for="fact in facts" :key="fact">{{ fact }}</li>
      </ul>
    </div>
  </section>
</template>
