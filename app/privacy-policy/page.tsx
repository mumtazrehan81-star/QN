import { Mail } from 'lucide-react';
import type { Metadata } from 'next';

import { LegalContent } from '@/components/sections/legal-content';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { legalUpdatedAt, privacySections } from '@/constants/legal';
import { siteConfig } from '@/constants/site';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How Noor Quran Academy collects, uses, stores and protects your personal information — including the additional safeguards that apply to student data for children.',
  path: '/privacy-policy',
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="We collect the minimum information needed to arrange and deliver your classes — nothing more. This page explains exactly what that means."
        crumbs={crumbs}
      >
        <p className="pt-2 text-sm font-medium text-muted-foreground">
          Last updated: <time dateTime={legalUpdatedAt}>{formatDate(legalUpdatedAt)}</time>
        </p>
      </PageHeader>

      <LegalContent sections={privacySections} />

      {/* --------------------------- Contact for queries -------------------------- */}
      <section className="pb-20" aria-labelledby="privacy-contact-heading">
        <Container size="narrow">
          <div className="rounded-4xl border border-border bg-card p-8 text-center shadow-[var(--shadow-soft)]">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
              <Mail className="size-6" aria-hidden="true" />
            </span>

            <h2 id="privacy-contact-heading" className="mt-5 text-xl font-bold sm:text-2xl">
              Questions about your data?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Write to our data protection contact and we will respond within thirty days. You may
              request a copy of your data, ask for corrections, or request deletion at any time.
            </p>

            <ButtonLink href={`mailto:${siteConfig.contact.email}`} className="mt-6">
              {siteConfig.contact.email}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <JsonLd id="ld-privacy" schema={breadcrumbSchema(crumbs)} />
    </>
  );
}
