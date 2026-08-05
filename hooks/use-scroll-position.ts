'use client';

import { useEffect, useState } from 'react';

interface ScrollState {
  y: number;
  /** True once the page has scrolled past `threshold`. */
  scrolled: boolean;
  direction: 'up' | 'down';
}

/**
 * Passive, rAF-throttled scroll observer used by the sticky navbar and the
 * back-to-top button. Reads are batched so scrolling never triggers layout
 * thrashing.
 */
export function useScrollPosition(threshold = 24): ScrollState {
  const [state, setState] = useState<ScrollState>({ y: 0, scrolled: false, direction: 'up' });

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setState((previous) => {
        const direction = y > lastY && y > threshold ? 'down' : 'up';
        lastY = y;
        const scrolled = y > threshold;
        if (previous.y === y && previous.scrolled === scrolled && previous.direction === direction) {
          return previous;
        }
        return { y, scrolled, direction };
      });
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return state;
}
