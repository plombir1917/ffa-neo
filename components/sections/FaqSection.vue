<script setup lang="ts">
import { faq } from '~/data/journey'
import { site } from '~/data/site'

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="bg-paper-2 py-24 md:py-32" aria-labelledby="faq-title">
    <div class="container-neo grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          title-id="faq-title"
          eyebrow="Вопросы"
          title="Что спрашивают родители"
          subtitle="Если нужного вопроса нет — позвоните, ответим честно и без «продажи»."
        />
        <BaseButton :href="site.phone.href" variant="outline" class="mt-8">
          {{ site.phone.display }}
        </BaseButton>
      </div>

      <div v-reveal class="rounded-[1.75rem] bg-white px-6 py-2 md:px-8 [&>div:last-child]:border-b-0">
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
