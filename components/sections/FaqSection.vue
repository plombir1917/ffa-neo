<script setup lang="ts">
import { faq } from '~/data/journey'
import { site } from '~/data/site'

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="py-20 md:py-32" aria-labelledby="faq-title">
    <div class="container-neo grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <h2 id="faq-title" v-wipe class="section-title">Частые вопросы</h2>
        <p class="section-sub mt-6 max-w-[34ch]">
          Не нашли свой вопрос? Позвоните, ответим без «приходите, там разберёмся».
        </p>
        <a
          :href="site.phone.href"
          class="phone-d mt-5 inline-block text-neo-600 hover:text-neo-500"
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
