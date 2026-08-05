import { ScrollText } from 'lucide-react';
import type { Metadata } from 'next';

import { LegalContent } from '@/components/sections/legal-content';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { legalUpdatedAt, termsSections } from '@/constants/legal';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = buildMetadata({
  title: 'Terms & Conditions',
  description:
    'The terms governing enrolment at Noor Quran Academy — covering free trials, fees, rescheduling, make-up classes, refunds and cancellation.',
  path: '/terms-and-conditions',
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Terms & Conditions', href: '/terms-and-conditions' },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Plain-language terms covering enrolment, fees, rescheduling, refunds and cancellation. No clause here is designed to surprise you later."
        crumbs={crumbs}
      >
        <p className="pt-2 text-sm font-medium text-muted-foreground">
          Last updated: <time dateTime={legalUpdatedAt}>{formatDate(legalUpdatedAt)}</time>
        </p>
      </PageHeader>

      <LegalContent sections={termsSections} />

      <section className="pb-20" aria-labelledby="terms-contact-heading">
        <Container size="narrow">
          <div className="rounded-4xl border border-border bg-card p-8 text-center shadow-[var(--shadow-soft)]">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
              <ScrollText className="size-6" aria-hidden="true" />
            </span>

            <h2 id="terms-contact-heading" className="mt-5 text-xl font-bold sm:text-2xl">
              Something here unclear?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Ask before you enrol, not after. An academic advisor will explain any clause in plain
              language and confirm it in writing.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact">Contact the academy</ButtonLink>
              <ButtonLink href="/privacy-policy" variant="outline">
                Read the Privacy Policy
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd id="ld-terms" schema={breadcrumbSchema(crumbs)} />
    </>
  );
}
