'use client';

import { useEffect, useRef, useState } from 'react';

import { usePrefersReducedMotion } from './use-media-query';

/**
 * Animates a number from 0 to `target` once `active` becomes true.
 * Uses an ease-out curve and jumps straight to the target when the visitor
 * prefers reduced motion.
 */
export function useCountUp(target: number, active: boolean, duration = 1800): number {
  const [value, setValue] = useState(0);
  const frameRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!active) return;

    if (reducedMotion) {
      setValue(target);
      return;
    }

    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo — fast start, gentle settle.
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(target * eased));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [active, duration, reducedMotion, target]);

  return value;
}
