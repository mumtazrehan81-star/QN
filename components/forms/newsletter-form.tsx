'use client';

import { Loader2, Send } from 'lucide-react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

import { HoneypotField } from '@/components/ui/form-field';
import { subscribeToNewsletter } from '@/lib/actions';
import { initialFormState } from '@/lib/form-state';
import { cn } from '@/lib/utils';

function SubmitButton({ tone }: { tone: 'light' | 'dark' }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        'inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold',
        'transition-all duration-300 disabled:opacity-70',
        tone === 'dark'
          ? 'bg-white text-brand-800 hover:bg-brand-50 hover:shadow-[var(--shadow-soft)]'
          : 'bg-primary text-primary-foreground hover:bg-primary-hover',
      )}
    >
      {pending ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Send className="size-4" aria-hidden="true" />
      )}
      {pending ? 'Subscribing…' : 'Subscribe'}
    </button>
  );
}

/**
 * Compact newsletter capture used in the footer and CTA bands.
 * `tone="dark"` styles it for placement on a brand-coloured background.
 */
export function NewsletterForm({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [state, formAction] = useActionState(subscribeToNewsletter, initialFormState);

  return (
    <form action={formAction} className="flex flex-col gap-3" noValidate>
      <HoneypotField />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="your.email@example.com"
            aria-invalid={state.status === 'error' ? true : undefined}
            aria-describedby={state.message ? 'newsletter-status' : undefined}
            className={cn(
              'h-12 w-full rounded-full border px-5 text-sm transition-all duration-200',
              'focus:outline-none focus:ring-4',
              tone === 'dark'
                ? 'border-white/25 bg-white/10 text-white placeholder:text-white/55 focus:border-white/60 focus:ring-white/15'
                : 'border-input-border bg-card text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-primary/15',
            )}
          />
        </div>

        <SubmitButton tone={tone} />
      </div>

      {state.message ? (
        <p
          id="newsletter-status"
          role="status"
          aria-live="polite"
          className={cn(
            'text-xs font-medium',
            state.status === 'success'
              ? tone === 'dark'
                ? 'text-gold-200'
                : 'text-success'
              : tone === 'dark'
                ? 'text-rose-200'
                : 'text-danger',
          )}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
