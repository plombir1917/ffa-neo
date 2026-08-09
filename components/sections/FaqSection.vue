<script setup lang="ts">
import { faq } from '~/data/journey'
import { site } from '~/data/site'

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="py-20 md:py-28" aria-labelledby="faq-title">
    <div class="container-neo grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <h2 id="faq-title" v-reveal class="section-title">Частые вопросы</h2>
        <p class="mt-5 text-[0.9375rem] text-ink-soft">
          Не нашли свой вопрос? Позвоните, ответим без «приходите, там разберёмся».
        </p>
        <a
          :href="site.phone.href"
          class="mt-3 inline-block text-2xl font-extrabold transition-colors hover:text-neo-600"
        >{{ site.phone.display }}</a>
      </div>

      <div v-reveal class="border-t border-ink/15">
        <AppAccordion
          v-for="(item, i) in faq"
          :key="item.q"
          :index="i"
          :question="item.q"
          :answer="item.a"
          :open="openIndex === i"
          @toggle="toggle(i)"
        />
      </div>
    </div>
  </section>
</template>
