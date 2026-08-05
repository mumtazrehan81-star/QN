import Link from 'next/link';

import { siteConfig } from '@/constants/site';
import { cn } from '@/lib/utils';

/**
 * Wordmark + eight-point star monogram, drawn as inline SVG so it scales
 * perfectly, inherits theme colours and costs no extra request.
 */
export function Logo({
  className,
  tone = 'default',
}: {
  className?: string;
  tone?: 'default' | 'inverse';
}) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-2.5 rounded-xl', className)}
      aria-label={`${siteConfig.name} — home`}
    >
      <span
        className={cn(
          'relative grid size-10 shrink-0 place-items-center rounded-xl shadow-[var(--shadow-soft)]',
          'transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-12',
          tone === 'inverse' ? 'bg-white/15 ring-1 ring-white/25' : 'bg-primary',
        )}
      >
        <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true" fill="none">
          <path
            d="M16 2.5 20 12l9.5 4-9.5 4-4 9.5-4-9.5L2.5 16 12 12z"
            className={tone === 'inverse' ? 'fill-white' : 'fill-[var(--primary-foreground)]'}
            opacity="0.95"
          />
          <circle
            cx="16"
            cy="16"
            r="3"
            className={tone === 'inverse' ? 'stroke-white' : 'stroke-[var(--primary-foreground)]'}
            strokeWidth="1.4"
            opacity="0.8"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-lg font-extrabold tracking-tight',
            tone === 'inverse' ? 'text-white' : 'text-foreground',
          )}
        >
          Noor<span className={tone === 'inverse' ? 'text-gold-300' : 'text-primary'}>Quran</span>
        </span>
        <span
          className={cn(
            'mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em]',
            tone === 'inverse' ? 'text-white/70' : 'text-muted-foreground',
          )}
        >
          Academy
        </span>
      </span>
    </Link>
  );
}
