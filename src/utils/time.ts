export interface ElapsedDuration {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

/**
 * Calculates elapsed days, remaining hours, minutes, and seconds
 * from a configured ISO timestamp (e.g. '2024-12-10T00:00:00+07:00').
 */
export function calculateElapsedDuration(startDateIso: string, nowMs: number = Date.now()): ElapsedDuration {
  const startMs = Date.parse(startDateIso);
  if (Number.isNaN(startMs) || nowMs <= startMs) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0,
    };
  }

  const totalSeconds = Math.floor((nowMs - startMs) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
  };
}

export function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}

export function triggerPetalBurst(amount: number = 14): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('petal-burst', { detail: { amount } }));
  }
}
