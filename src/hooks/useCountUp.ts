"use client";

import { useEffect, useState } from "react";

export function useCountUp(
  target: number,
  isActive: boolean,
  duration: number = 1500
) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const startTime = performance.now();
    let raf: number;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(eased * target);

      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, isActive, duration]);

  return current;
}
