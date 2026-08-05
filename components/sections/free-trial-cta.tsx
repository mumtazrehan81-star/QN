import { ArrowRight, CalendarCheck, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { whatsappLink } from '@/constants/site';
import { cn } from '@/lib/utils';

const highlights = [
  { icon: Sparkles, label: '3 full-length classes, completely free' },
  { icon: ShieldCheck, label: 'No card details and no obligation' },
  { icon: CalendarCheck, label: 'Teacher matched within 24 hours' },
];

/** High-contrast conversion band placed mid-page and near the footer. */
export function FreeTrialCta({ className }: { className?: string }) {
  return (
    <section className={cn('py-16 sm:py-20', className)} aria-labelledby="free-trial-cta-heading">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-4xl bg-brand-900 px-6 py-14 text-center shadow-[var(--shadow-lift)] sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pattern-islamic absolute inset-0 -z-10 opacity-[0.09] invert"
            />
            <div
              aria-hidden="true"
              className="absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-primary/30 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -right-16 -z-10 size-80 rounded-full bg-accent/20 blur-[110px]"
            />

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white ring-1 ring-inset ring-white/20">
              <Sparkles className="size-4 text-gold-300" aria-hidden="true" />
              Free Trial
            </span>

            <h2
              id="free-trial-cta-heading"
              className="mx-auto mt-6 max-w-2xl text-3xl leading-tight text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Start with three free classes. Decide afterwards.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Meet a certified teacher, get an honest assessment of your level, and see how the
              lessons feel — before any payment is discussed.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/free-trial" variant="inverse" size="lg">
                Book my free trial
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>

              <ButtonLink
                href={whatsappLink}
                external
                size="lg"
                className="border border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Chat on WhatsApp
              </ButtonLink>
            </div>

            <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {highlights.map((highlight) => (
                <li
                  key={highlight.label}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/75"
                >
                  <highlight.icon className="size-4 shrink-0 text-gold-300" aria-hidden="true" />
                  {highlight.label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
