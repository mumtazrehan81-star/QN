import { ArrowRight, MessageCircleQuestion } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';
import { Accordion } from '@/components/ui/accordion';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { homepageFaqs } from '@/constants/faqs';
import type { Faq } from '@/types';
import { cn } from '@/lib/utils';

interface FaqSectionProps {
  faqs?: Faq[];
  showCta?: boolean;
  className?: string;
}

/**
 * Two-column FAQ block: a sticky intro on the left, the accordion on the right.
 * The matching FAQPage JSON-LD is emitted by the page that renders this.
 */
export function FaqSection({ faqs = homepageFaqs, showCta = true, className }: FaqSectionProps) {
  return (
    <section className={cn('section-y', className)} aria-labelledby="faq-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="flex flex-col gap-5" direction="right">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary ring-1 ring-inset ring-primary/20">
                  <MessageCircleQuestion className="size-4" aria-hidden="true" />
                  FAQs
                </span>

                <h2 id="faq-heading" className="text-3xl leading-tight sm:text-4xl">
                  Questions families ask before they enrol
                </h2>

                <p className="text-base leading-relaxed text-muted-foreground">
                  Everything about trial classes, teacher preferences, scheduling and fees. If
                  something is still unclear, an academic advisor will answer personally.
                </p>

                {showCta ? (
                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <ButtonLink href="/faqs" variant="secondary">
                      All FAQs
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </ButtonLink>

                    <ButtonLink href="/contact" variant="ghost">
                      Ask a question
                    </ButtonLink>
                  </div>
                ) : null}
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal direction="left">
              <Accordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
