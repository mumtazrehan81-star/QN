import type { Metadata } from 'next';

import { ContactCta } from '@/components/sections/contact-cta';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { Accordion } from '@/components/ui/accordion';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { Reveal } from '@/components/ui/reveal';
import { faqCategories, faqs } from '@/constants/faqs';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Frequently Asked Questions',
  description: pageIntros.faqs.description,
  path: '/faqs',
  keywords: ['Quran academy FAQ', 'online Quran class questions'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'FAQs', href: '/faqs' },
];

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.faqs.eyebrow}
        title={pageIntros.faqs.title}
        description={pageIntros.faqs.description}
        crumbs={crumbs}
      />

      <section className="section-y" aria-label="Frequently asked questions by category">
        <Container size="narrow">
          {/* In-page navigation between categories. */}
          <Reveal>
            <nav aria-label="FAQ categories" className="flex flex-wrap justify-center gap-2">
              {faqCategories.map((category) => (
                <a
                  key={category}
                  href={`#faq-${category.toLowerCase()}`}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  {category}
                </a>
              ))}
            </nav>
          </Reveal>

          <div className="mt-14 flex flex-col gap-14">
            {faqCategories.map((category) => {
              const items = faqs.filter((faq) => faq.category === category);

              return (
                <div key={category} id={`faq-${category.toLowerCase()}`} className="scroll-mt-28">
                  <Reveal>
                    <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
                      <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
                      {category}
                    </h2>
                  </Reveal>

                  <Reveal className="mt-6">
                    <Accordion items={items} defaultOpenIndex={null} />
                  </Reveal>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <FreeTrialCta className="bg-background-alt" />
      <ContactCta />

      <JsonLd id="ld-faqs" schema={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
    </>
  );
}
