/**
 * Директива `v-reveal` — плавное появление блока при попадании во вьюпорт.
 *
 * Разметка сама по себе не скрывает контент: класс `.reveal` навешивает директива
 * при монтировании, поэтому без JS (и в SSR-выдаче для поисковиков) блок виден сразу.
 *
 *   <div v-reveal>…</div>          — без задержки
 *   <div v-reveal="120">…</div>    — с задержкой 120 мс (для каскада карточек)
 */
export default defineNuxtPlugin((nuxtApp) => {
  const observed = new WeakMap<Element, IntersectionObserver>()

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),

    mounted(el: HTMLElement, binding) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const delay = Number(binding.value) || 0
      if (delay) el.style.setProperty('--delay', `${delay}ms`)
      el.classList.add('reveal')

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            el.classList.add('reveal-in')
            observer.disconnect()
            observed.delete(el)
          }
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
      )

      observer.observe(el)
      observed.set(el, observer)
    },

    unmounted(el: HTMLElement) {
      observed.get(el)?.disconnect()
      observed.delete(el)
    },
  })
})
