'use client';

import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/components/layout/theme-provider';
import { useMounted } from '@/hooks';
import { cn } from '@/lib/utils';

/**
 * Light/dark switch.
 *
 * Renders a neutral placeholder until mounted so the server and client markup
 * match, then animates between the sun and moon glyphs.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const mounted = useMounted();
  const { resolvedTheme, toggleTheme } = useTheme();

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted ? `Switch to ${isDark ? 'light' : 'dark'} theme` : 'Toggle colour theme'
      }
      aria-pressed={mounted ? isDark : undefined}
      className={cn(
        'relative grid size-10 place-items-center rounded-full border border-border bg-card',
        'text-foreground transition-all duration-300',
        'hover:border-primary/45 hover:text-primary hover:shadow-[var(--shadow-soft)]',
        className,
      )}
    >
      <span className="relative block size-5">
        <motion.span
          className="absolute inset-0 grid place-items-center"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -70 : 0, scale: isDark ? 0.6 : 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Sun className="size-5" aria-hidden="true" />
        </motion.span>

        <motion.span
          className="absolute inset-0 grid place-items-center"
          initial={false}
          animate={{ opacity: isDark ? 1 : 0, rotate: isDark ? 0 : 70, scale: isDark ? 1 : 0.6 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Moon className="size-5" aria-hidden="true" />
        </motion.span>
      </span>
    </button>
  );
}
