import { CalendarClock, Check, MessageCircle, ShieldCheck, Sparkles, UserRoundCheck } from 'lucide-react';
import type { Metadata } from 'next';

import { TrialForm } from '@/components/forms/trial-form';
import { FaqSection } from '@/components/sections/faq-section';
import { LearningProcess } from '@/components/sections/learning-process';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { Reveal } from '@/components/ui/reveal';
import { faqs } from '@/constants/faqs';
import { whatsappLink } from '@/constants/site';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Book Your Free Trial Classes',
  description: pageIntros.freeTrial.description,
  path: '/free-trial',
  keywords: ['free Quran trial class', 'book Quran lesson', 'trial Quran teacher'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Free Trial', href: '/free-trial' },
];

const included = [
  'Three full-length one-to-one classes, completely free',
  'A teacher matched to your language, level and gender preference',
  'A written assessment of the student’s current level',
  'A recommended study plan with realistic timelines',
  'No card details, no automatic enrolment, no sales calls',
];

const reassurance = [
  { icon: Sparkles, title: '3 free classes', detail: 'Full-length lessons, not demos.' },
  { icon: ShieldCheck, title: 'No card needed', detail: 'Nothing to cancel afterwards.' },
  { icon: UserRoundCheck, title: 'Matched teacher', detail: 'Male or female, your choice.' },
  { icon: CalendarClock, title: 'Within 24 hours', detail: 'Confirmation by email and WhatsApp.' },
];

const trialFaqs = faqs.filter((faq) => ['f1', 'f2', 'f3', 'f4', 'f6', 'f10'].includes(faq.id));

export default function FreeTrialPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.freeTrial.eyebrow}
        title={pageIntros.freeTrial.title}
        description={pageIntros.freeTrial.description}
        crumbs={crumbs}
      />

      {/* --------------------------- Form + assurances --------------------------- */}
      <section className="section-y" aria-labelledby="trial-form-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* ------------------------------ Sidebar ------------------------------ */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal direction="right" className="flex flex-col gap-7">
                  <div>
                    <h2 className="text-2xl font-bold sm:text-3xl">What your free trial includes</h2>
                    <ul className="mt-6 flex flex-col gap-3.5">
                      {included.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                          >
                            <Check className="size-3.5" strokeWidth={3} />
                          </span>
                          <span className="text-[0.95rem] leading-relaxed text-muted-foreground">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className="grid grid-cols-2 gap-4">
                    {reassurance.map((point) => (
                      <div
                        key={point.title}
                        className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]"
                      >
                        <point.icon className="size-5 text-primary" aria-hidden="true" />
                        <dt className="mt-2.5 font-display text-sm font-bold text-foreground">
                          {point.title}
                        </dt>
                        <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {point.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="rounded-3xl bg-primary-soft p-6">
                    <p className="text-sm leading-relaxed text-primary">
                      Prefer to talk it through first? Message an academic advisor and we will
                      recommend a starting point before you book anything.
                    </p>
                    <ButtonLink
                      href={whatsappLink}
                      external
                      variant="secondary"
                      size="sm"
                      className="mt-4"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </ButtonLink>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* -------------------------------- Form ------------------------------- */}
            <div className="lg:col-span-7">
              <Reveal direction="left">
                <div className="rounded-4xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-9">
                  <h2 id="trial-form-heading" className="text-2xl font-bold">
                    Book your free classes
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    It takes about a minute. Fields marked with an asterisk are required.
                  </p>

                  <div className="mt-8">
                    <TrialForm />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <LearningProcess />
      <TestimonialsSection className="bg-background-alt" />
      <FaqSection faqs={trialFaqs} className="bg-background" />

      <JsonLd id="ld-free-trial" schema={[breadcrumbSchema(crumbs), faqSchema(trialFaqs)]} />
    </>
  );
}
