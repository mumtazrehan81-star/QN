import type { Metadata } from 'next';

import { BlogSection } from '@/components/sections/blog-section';
import { ContactCta } from '@/components/sections/contact-cta';
import { CoursesSection } from '@/components/sections/courses-section';
import { FaqSection } from '@/components/sections/faq-section';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { Hero } from '@/components/sections/hero';
import { LearningProcess } from '@/components/sections/learning-process';
import { PricingSection } from '@/components/sections/pricing-section';
import { Stats } from '@/components/sections/stats';
import { TeachersSection } from '@/components/sections/teachers-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { WhyChooseUs } from '@/components/sections/why-choose-us';
import { JsonLd } from '@/components/ui/json-ld';
import { homepageFaqs } from '@/constants/faqs';
import { siteConfig } from '@/constants/site';
import { buildMetadata } from '@/lib/seo';
import { courseListSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} — Online Quran Classes with Certified Teachers`,
  description: siteConfig.description,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <WhyChooseUs />
      <CoursesSection />
      <LearningProcess />
      <TeachersSection />
      <TestimonialsSection />
      <PricingSection className="bg-background" />
      <FreeTrialCta />
      <FaqSection className="bg-background-alt" />
      <BlogSection className="bg-background" />
      <ContactCta className="bg-background-alt" />

      <JsonLd id="ld-home" schema={[faqSchema(homepageFaqs), courseListSchema()]} />
    </>
  );
}
