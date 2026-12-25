<script setup lang="ts">
/**
 * Вопрос про cookie. Сам он показывается только между первым экраном и контактами:
 * ни заголовок с кнопками, ни телефон, ни подвал карточка не закрывает.
 * На телефоне она стоит над панелью с кнопками (MobileCtaBar).
 */
const { open, restore, answer } = useMetrika()
const loaderDone = useState('loader-done', () => false)
const route = useRoute()

const ask = ref(false)
const free = ref(false)
const visible = computed(() => open.value || (ask.value && loaderDone.value && free.value))

function place() {
  const first = document.querySelector('#top')
  const end = document.querySelector('#zapis') ?? document.querySelector('footer')
  const passed = !first || first.getBoundingClientRect().bottom < innerHeight * 0.2
  free.value = passed && (!end || end.getBoundingClientRect().top > innerHeight)
}

onMounted(() => {
  ask.value = restore()
  place()
})
useEventListener('scroll', place, { passive: true })
useEventListener('resize', place, { passive: true })
watch(() => route.path, () => nextTick(place), { flush: 'post' })

function reply(yes: boolean) {
  ask.value = false
  answer(yes)
}
</script>

<template>
  <Transition name="notice">
    <section
      v-if="visible"
      aria-label="Согласие на cookie"
      class="on-dark fixed inset-x-3 bottom-[5.25rem] z-[45] rounded-card border border-white/15 bg-neo-950 p-4 text-white shadow-[0_1rem_3rem_rgb(18_16_26/0.35)] sm:left-auto sm:w-[19rem] lg:bottom-6 lg:right-6"
    >
      <p class="text-[0.9375rem] leading-relaxed text-white/85">
        Мы используем cookie.
        <NuxtLink to="/privacy" class="text-white underline underline-offset-4 hover:text-neo-200">Подробнее</NuxtLink>
      </p>
      <div class="mt-3 grid grid-cols-2 gap-2">
        <BaseButton variant="ghost" class="px-3 py-3" @click="reply(false)">Отклонить</BaseButton>
        <BaseButton variant="ghost" class="px-3 py-3" @click="reply(true)">Принять</BaseButton>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
.notice-enter-active { transition: opacity 0.3s, transform 0.5s var(--ease-quint); }
.notice-leave-active { transition: opacity 0.2s, transform 0.2s; }
.notice-enter-from, .notice-leave-to { opacity: 0; transform: translateY(1rem); }
@media (prefers-reduced-motion: reduce) {
  .notice-enter-from, .notice-leave-to { transform: none; }
}
</style>
