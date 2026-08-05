import type { Metadata } from 'next';

import { CoursesSection } from '@/components/sections/courses-section';
import { FaqSection } from '@/components/sections/faq-section';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { LearningProcess } from '@/components/sections/learning-process';
import { PricingSection } from '@/components/sections/pricing-section';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { faqs } from '@/constants/faqs';
import { breadcrumbSchema, courseListSchema, faqSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Online Quran Courses',
  description: pageIntros.courses.description,
  path: '/courses',
  keywords: [
    'Noorani Qaida online',
    'online Tajweed course',
    'Hifz programme online',
    'Islamic studies course',
  ],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Courses', href: '/courses' },
];

const courseFaqs = faqs.filter((faq) => faq.category === 'Classes');

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.courses.eyebrow}
        title={pageIntros.courses.title}
        description={pageIntros.courses.description}
        crumbs={crumbs}
      />

      <CoursesSection showAll showHeading={false} className="bg-background pt-16 sm:pt-20" />
      <LearningProcess />
      <PricingSection className="bg-background-alt" />
      <FreeTrialCta />
      <FaqSection faqs={courseFaqs} className="bg-background-alt" />

      <JsonLd
        id="ld-courses"
        schema={[breadcrumbSchema(crumbs), courseListSchema(), faqSchema(courseFaqs)]}
      />
    </>
  );
}
