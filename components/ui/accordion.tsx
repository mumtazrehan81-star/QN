'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useId, useState } from 'react';

import { cn } from '@/lib/utils';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Index opened on first render; `null` starts fully collapsed. */
  defaultOpenIndex?: number | null;
  className?: string;
}

/**
 * Single-open accordion built on native buttons.
 *
 * Accessibility: each trigger controls its panel via `aria-controls` /
 * `aria-expanded`, panels are labelled by their trigger, and collapsed content
 * is removed from the accessibility tree rather than merely hidden visually.
 */
export function Accordion({ items, defaultOpenIndex = 0, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={cn('divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={cn(
                  'flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-7 sm:py-6',
                  'hover:bg-muted/60 focus-visible:bg-muted/60',
                  isOpen && 'bg-muted/40',
                )}
              >
                <span
                  className={cn(
                    'font-display text-base font-semibold leading-snug transition-colors sm:text-lg',
                    isOpen ? 'text-primary' : 'text-foreground',
                  )}
                >
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300',
                    isOpen
                      ? 'rotate-45 border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground',
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 text-[0.95rem] leading-relaxed text-muted-foreground sm:px-7 sm:pb-7 sm:pr-16">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
