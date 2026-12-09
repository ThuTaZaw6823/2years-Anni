import { useEffect, useState } from 'react';
import { calculateElapsedDuration, type ElapsedDuration } from '../utils/time';

export function useRelationshipTimer(startDateIso: string): ElapsedDuration {
  const [elapsed, setElapsed] = useState<ElapsedDuration>(() =>
    calculateElapsedDuration(startDateIso)
  );

  useEffect(() => {
    setElapsed(calculateElapsedDuration(startDateIso));
    const timer = window.setInterval(() => {
      setElapsed(calculateElapsedDuration(startDateIso));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [startDateIso]);

  return elapsed;
}
