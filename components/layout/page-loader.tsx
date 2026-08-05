'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Brand splash shown on the very first paint of a session.
 *
 * It dismisses as soon as the window `load` event fires (or after a short
 * ceiling, so a slow third-party asset can never trap the visitor), and it is
 * `aria-hidden` because the real content is already in the DOM behind it.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const dismiss = () => setVisible(false);

    if (document.readyState === 'complete') {
      // Small delay avoids a jarring one-frame flash on fast connections.
      const timer = setTimeout(dismiss, 260);
      return () => clearTimeout(timer);
    }

    window.addEventListener('load', dismiss);
    const failsafe = setTimeout(dismiss, 2200);

    return () => {
      window.removeEventListener('load', dismiss);
      clearTimeout(failsafe);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[80] grid place-items-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pattern-islamic absolute inset-0 opacity-[0.05]" />

          <div className="relative flex flex-col items-center gap-6">
            <motion.svg
              viewBox="0 0 64 64"
              className="size-16 text-primary"
              fill="none"
              initial={{ rotate: 0, scale: 0.9 }}
              animate={{ rotate: 360, scale: 1 }}
              transition={{
                rotate: { duration: 3.6, repeat: Infinity, ease: 'linear' },
                scale: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <path
                d="M32 4 40 24l20 8-20 8-8 20-8-20-20-8 20-8z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="1.6" opacity="0.6" />
            </motion.svg>

            <div className="h-0.5 w-40 overflow-hidden rounded-full bg-muted">
              <span className="block h-full w-1/3 rounded-full bg-primary [animation:progress-sweep_1.1s_ease-in-out_infinite]" />
            </div>

            <p className="font-display text-sm font-semibold tracking-[0.2em] text-muted-foreground">
              NOOR QURAN ACADEMY
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
