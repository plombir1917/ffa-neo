/** Типы и обёртка над счётчиком Метрики (сам счётчик подключает plugins/metrika.client.ts). */
declare global {
  interface Window {
    ym?: ((id: number, action: string, ...args: unknown[]) => void) & {
      a?: unknown[];
      l?: number;
    };
  }
}

/**
 * Отправляет цель в Метрику.
 * Звать безопасно всегда: на сервере и без подключённого счётчика вызов ничего не делает.
 */
export function reachGoal(goal: string) {
  if (!import.meta.client) return;

  const {
    public: { metrikaId },
  } = useRuntimeConfig();
  if (!metrikaId) return;

  window.ym?.(Number(metrikaId), 'reachGoal', goal);
}

export {};
