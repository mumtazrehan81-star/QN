'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { useCallback, useState } from 'react';

import { siteConfig, whatsappLink } from '@/constants/site';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/lib/utils';

/**
 * Floating WhatsApp launcher + back-to-top control.
 *
 * Both live in one fixed stack so they can never overlap, and the back-to-top
 * button only mounts once the visitor has scrolled far enough for it to be
 * useful.
 */
export function FloatingActions() {
  const { y } = useScrollPosition(0);
  const [expanded, setExpanded] = useState(false);

  const showBackToTop = y > 600;

  const scrollToTop = useCallback(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-6">
      {/* ---------------------------- Back to top ---------------------------- */}
      <AnimatePresence>
        {showBackToTop ? (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'pointer-events-auto grid size-11 place-items-center rounded-full border border-border',
              'bg-card text-foreground shadow-[var(--shadow-card)] transition-all duration-300',
              'hover:-translate-y-1 hover:border-primary/45 hover:text-primary',
            )}
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>

      {/* ------------------------------ WhatsApp ----------------------------- */}
      <div className="pointer-events-auto flex items-center gap-2">
        <AnimatePresence>
          {expanded ? (
            <motion.div
              initial={{ opacity: 0, x: 12, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[15rem] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-lift)]"
            >
              <p className="text-sm font-semibold text-foreground">Need help choosing a course?</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Message an academic advisor on WhatsApp — we usually reply within minutes during
                office hours.
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-xs font-bold text-[#04240f] transition-transform duration-200 hover:scale-[1.02]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Start chat
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded((open) => !open)}
          aria-expanded={expanded}
          aria-label={
            expanded ? 'Close WhatsApp panel' : `Contact ${siteConfig.shortName} on WhatsApp`
          }
          className={cn(
            'relative grid size-14 place-items-center rounded-full bg-[#25D366] text-[#04240f]',
            'shadow-[0_12px_32px_-10px_rgba(37,211,102,0.7)] transition-transform duration-300',
            'hover:scale-105 active:scale-95',
          )}
        >
          {/* Attention pulse — decorative, disabled under reduced motion. */}
          {!expanded ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-[pulse-ring_2.4s_var(--ease-out-soft)_infinite] rounded-full bg-[#25D366] opacity-60 motion-reduce:hidden"
            />
          ) : null}

          {expanded ? (
            <X className="relative size-6" aria-hidden="true" />
          ) : (
            <MessageCircle className="relative size-7" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
