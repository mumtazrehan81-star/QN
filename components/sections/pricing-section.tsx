import { Check } from 'lucide-react';

import { PricingCard } from '@/components/cards/pricing-card';
import { Container } from '@/components/ui/container';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { pricingAssurances, pricingPlans } from '@/constants/pricing';
import { cn } from '@/lib/utils';

interface PricingSectionProps {
  showHeading?: boolean;
  className?: string;
}

export function PricingSection({ showHeading = true, className }: PricingSectionProps) {
  return (
    <section className={cn('section-y', className)} aria-labelledby="pricing-heading">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Pricing Plans"
            title={<span id="pricing-heading">Straightforward pricing, no surprises</span>}
            description="Every plan includes private one-to-one classes with a certified teacher, flexible scheduling and free make-up lessons. No registration fee, ever."
          />
        ) : null}

        <RevealGroup
          className={cn('grid gap-6 lg:grid-cols-3 lg:gap-7', showHeading && 'mt-16')}
          stagger={0.1}
        >
          {pricingPlans.map((plan) => (
            <RevealItem key={plan.id} className="h-full">
              <PricingCard plan={plan} />
            </RevealItem>
          ))}
        </RevealGroup>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {pricingAssurances.map((assurance) => (
            <li
              key={assurance}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground"
            >
              <Check className="size-4 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
              {assurance}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
