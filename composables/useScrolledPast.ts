/**
 * Прокручена ли страница дальше указанного порога.
 *
 * Своя реализация вместо `useWindowScroll` из VueUse: та читает `window.scrollY`
 * один раз при setup и дальше ждёт события `scroll`. При обновлении страницы браузер
 * восстанавливает позицию прокрутки уже после гидратации, событие до подписки не долетает,
 * и значение так и остаётся нулём — из-за этого шапка теряла тёмный фон, а мобильная
 * панель с CTA не появлялась. Поэтому значение перечитывается после монтирования,
 * на следующем кадре и после полной загрузки документа.
 */
export function useScrolledPast(threshold: number) {
  const passed = ref(false)

  function update() {
    passed.value = window.scrollY > threshold
  }

  onMounted(() => {
    update()
    requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    if (document.readyState !== 'complete') window.addEventListener('load', update)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
    window.removeEventListener('load', update)
  })

  return passed
}
