import { Star } from 'lucide-react';
import type { Metadata } from 'next';

import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { testimonials } from '@/constants/testimonials';
import { breadcrumbSchema, reviewsSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Student Testimonials',
  description: pageIntros.testimonials.description,
  path: '/testimonials',
  keywords: ['Quran academy reviews', 'online Quran class testimonials'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Testimonials', href: '/testimonials' },
];

const summary = [
  { label: 'Average rating', value: '4.9 / 5' },
  { label: 'Verified reviews', value: '2,100+' },
  { label: 'Would recommend', value: '97%' },
  { label: 'Countries represented', value: '32' },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.testimonials.eyebrow}
        title={pageIntros.testimonials.title}
        description={pageIntros.testimonials.description}
        crumbs={crumbs}
      >
        <div className="flex items-center gap-2 pt-2">
          <span className="flex" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} className="size-5 fill-accent text-accent" />
            ))}
          </span>
          <span className="text-sm font-semibold text-foreground">
            4.9 out of 5 from 2,100+ families
          </span>
        </div>
      </PageHeader>

      {/* ------------------------------- Summary bar ------------------------------ */}
      <section className="border-b border-border bg-card py-8" aria-label="Review summary">
        <Container>
          <RevealGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {summary.map((item) => (
              <RevealItem key={item.label} className="text-center">
                <p className="font-display text-2xl font-extrabold text-primary sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <TestimonialsSection
        showAll
        showHeading={false}
        className="bg-background pt-16 sm:pt-20"
        testimonials={testimonials}
      />

      <FreeTrialCta className="bg-background-alt" />

      <JsonLd id="ld-testimonials" schema={[breadcrumbSchema(crumbs), reviewsSchema()]} />
    </>
  );
}
