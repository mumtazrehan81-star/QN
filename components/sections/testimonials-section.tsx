import { ArrowRight } from 'lucide-react';

import { TestimonialCard } from '@/components/cards/testimonial-card';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { featuredTestimonials, testimonials as allTestimonials } from '@/constants/testimonials';
import type { Testimonial } from '@/types';
import { cn } from '@/lib/utils';

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
  showAll?: boolean;
  showHeading?: boolean;
  className?: string;
}

export function TestimonialsSection({
  testimonials,
  showAll = false,
  showHeading = true,
  className,
}: TestimonialsSectionProps) {
  const items = testimonials ?? (showAll ? allTestimonials : featuredTestimonials);

  return (
    <section
      className={cn('section-y bg-background-alt', className)}
      aria-labelledby="testimonials-heading"
    >
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Student Testimonials"
            title={<span id="testimonials-heading">Families in 32 countries, one common story</span>}
            description="Feedback from parents, adult beginners and Hifz students about the teachers they meet several times every week."
          />
        ) : null}

        <RevealGroup
          className={cn('grid gap-6 md:grid-cols-2 lg:grid-cols-3', showHeading && 'mt-14')}
        >
          {items.map((testimonial) => (
            <RevealItem key={testimonial.id} className="h-full">
              <TestimonialCard testimonial={testimonial} />
            </RevealItem>
          ))}
        </RevealGroup>

        {!showAll ? (
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/testimonials" variant="outline" size="lg">
              Read more stories
              <ArrowRight
                className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
