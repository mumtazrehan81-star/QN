import { Container } from '@/components/ui/container';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { learningProcess } from '@/constants/marketing';

/**
 * Four-step onboarding explainer. The connecting line is drawn with a
 * pseudo-element on large screens only, so the mobile stack stays clean.
 */
export function LearningProcess() {
  return (
    <section className="section-y" aria-labelledby="process-heading">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title={<span id="process-heading">From first enquiry to first lesson in 24 hours</span>}
          description="No lengthy forms, no sales calls. Four straightforward steps between you and your first class."
        />

        <RevealGroup className="relative mt-16" stagger={0.12}>
          {/* Connector line behind the step markers (desktop only). */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block"
          />

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {learningProcess.map((step) => (
              <RevealItem key={step.step} as="li">
                <div className="group relative flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
                  <span className="relative grid size-16 shrink-0 place-items-center rounded-2xl border border-border bg-card text-primary shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                    <step.icon className="size-7" aria-hidden="true" />

                    <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-accent font-display text-xs font-extrabold text-accent-foreground shadow-[var(--shadow-soft)]">
                      {step.step}
                    </span>
                  </span>

                  <h3 className="font-display text-lg font-bold leading-snug">{step.title}</h3>

                  <p className="max-w-xs text-sm leading-relaxed text-muted-foreground lg:max-w-none">
                    {step.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </ol>
        </RevealGroup>
      </Container>
    </section>
  );
}
