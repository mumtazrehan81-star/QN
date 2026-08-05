import type { Metadata } from 'next';

import { FaqSection } from '@/components/sections/faq-section';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { PlanComparison } from '@/components/sections/plan-comparison';
import { PricingSection } from '@/components/sections/pricing-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { faqs } from '@/constants/faqs';
import { pricingPlans } from '@/constants/pricing';
import { siteConfig } from '@/constants/site';
import { absoluteUrl } from '@/lib/utils';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing & Plans',
  description: pageIntros.pricing.description,
  path: '/pricing',
  keywords: ['Quran class fees', 'online Quran academy pricing', 'family Quran plan'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Pricing', href: '/pricing' },
];

const pricingFaqs = faqs.filter((faq) => faq.category === 'Pricing');

/** Offer catalogue so plans can appear as rich results in search. */
const offerSchema = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: `${siteConfig.name} class plans`,
  url: absoluteUrl('/pricing'),
  itemListElement: pricingPlans.map((plan) => ({
    '@type': 'Offer',
    name: `${plan.name} Plan`,
    description: plan.tagline,
    price: plan.price.toFixed(2),
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: absoluteUrl('/free-trial'),
    category: 'Online Quran classes',
  })),
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.pricing.eyebrow}
        title={pageIntros.pricing.title}
        description={pageIntros.pricing.description}
        crumbs={crumbs}
      />

      <PricingSection showHeading={false} className="pt-20 sm:pt-24" />
      <PlanComparison className="bg-background-alt" />
      <FreeTrialCta />
      <TestimonialsSection showHeading className="bg-background-alt" />
      <FaqSection faqs={pricingFaqs} className="bg-background" />

      <JsonLd
        id="ld-pricing"
        schema={[breadcrumbSchema(crumbs), offerSchema, faqSchema(pricingFaqs)]}
      />
    </>
  );
}
