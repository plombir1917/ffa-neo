/**
 * Яндекс Метрика: подключается только после согласия посетителя и только если задан
 * NUXT_PUBLIC_METRIKA_ID. Без номера нет ни счётчика, ни плашки, ни пункта в политике.
 *
 * Цели (в Метрике — «JavaScript-событие»): phone, vk, map. Считаются по адресу ссылки,
 * поэтому новые кнопки попадают в них сами.
 */
const KEY = 'cookie-consent'

type Ym = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number }

const read = () => {
  try { return localStorage.getItem(KEY) } catch { return null }
}
const save = (value: string) => {
  try { localStorage.setItem(KEY, value) } catch { /* приватный режим: спросим снова */ }
}

function goalOf(href: string) {
  if (href.startsWith('tel:')) return 'phone'
  if (href.includes('vk.com/') || href.includes('vk.ru/')) return 'vk'
  if (href.includes('yandex.ru/maps')) return 'map'
}

let started = false
function start(id: number) {
  if (started) return
  started = true

  // Очередь вызовов до загрузки скрипта: `ym` можно звать сразу, ничего не теряя.
  const w = window as unknown as { ym?: Ym }
  if (!w.ym) {
    const queue: Ym = (...args) => { (queue.a = queue.a || []).push(args) }
    queue.l = Date.now()
    w.ym = queue
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://mc.yandex.ru/metrika/tag.js?id=${id}`
  document.head.append(script)

  // Вебвизор пишет действия посетителя целиком, для страницы с контактами это лишнее.
  w.ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false })

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a')
    const goal = goalOf(link?.getAttribute('href') ?? '')
    if (goal) w.ym?.(id, 'reachGoal', goal)
  }, { capture: true })
}

export function useMetrika() {
  const id = Number(useRuntimeConfig().public.metrikaId) || 0
  const open = useState('cookie-open', () => false)

  return {
    enabled: id > 0,
    open,
    /** Ответ с прошлого раза: включает счётчик или говорит, что пора спросить. */
    restore(): boolean {
      if (!id) return false
      const answer = read()
      if (answer === 'yes') start(id)
      return !answer
    },
    answer(yes: boolean) {
      save(yes ? 'yes' : 'no')
      open.value = false
      if (yes) start(id)
      else if (started) location.reload() // согласие отозвали: страница без счётчика
    },
  }
}
