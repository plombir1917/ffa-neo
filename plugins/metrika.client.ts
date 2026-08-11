/**
 * Яндекс.Метрика. Подключается только если задан NUXT_PUBLIC_METRIKA_ID —
 * без номера счётчика в разметку не попадает ничего.
 *
 * Скрипт грузится после события `load`: счётчик не должен конкурировать за сеть
 * с первым экраном и портить LCP, по которому поисковики оценивают страницу.
 */
export default defineNuxtPlugin(() => {
  const {
    public: { metrikaId },
  } = useRuntimeConfig();

  if (!metrikaId) return;

  const id = Number(metrikaId);
  if (!Number.isFinite(id) || id <= 0) {
    console.warn('[metrika] NUXT_PUBLIC_METRIKA_ID не похож на номер счётчика:', metrikaId);
    return;
  }

  // Очередь вызовов до загрузки скрипта — так `ym` можно звать сразу, ничего не теряя.
  window.ym =
    window.ym ||
    function (...args: unknown[]) {
      (window.ym!.a = window.ym!.a || []).push(args);
    };
  window.ym.l = Date.now();

  const start = () => {
    const script = document.createElement('script');
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    script.async = true;
    document.head.appendChild(script);

    window.ym!(id, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      // Вебвизор пишет сессию целиком, включая имя ребёнка и телефон в форме.
      // Для сайта, который собирает персональные данные, это лишний риск —
      // включать осознанно и только вместе с настройкой маскирования полей.
      webvisor: false,
    });
  };

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
});
