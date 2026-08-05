import { Container } from '@/components/ui/container';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { whyChooseUs } from '@/constants/marketing';
import type { Feature } from '@/types';

interface WhyChooseUsProps {
  /** Trim the grid on pages that only need the headline reasons. */
  limit?: number;
  features?: Feature[];
}

export function WhyChooseUs({ limit, features = whyChooseUs }: WhyChooseUsProps) {
  const items = limit ? features.slice(0, limit) : features;

  return (
    <section className="section-y" aria-labelledby="why-choose-us-heading">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <span id="why-choose-us-heading">
              Everything a serious Quran student needs — and nothing they don&apos;t
            </span>
          }
          description="We built the academy around the things families told us actually matter: qualified teachers, private lessons, honest reporting and pricing you can plan around."
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((feature) => (
            <RevealItem key={feature.title}>
              <article className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]">
                {/* Wash that fades in on hover. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.07] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <span className="relative grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="size-6" aria-hidden="true" />
                </span>

                <h3 className="relative font-display text-lg font-bold leading-snug">
                  {feature.title}
                </h3>

                <p className="relative text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
