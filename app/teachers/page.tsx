import { BadgeCheck, ClipboardCheck, ShieldCheck, Video } from 'lucide-react';
import type { Metadata } from 'next';

import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { TeachersSection } from '@/components/sections/teachers-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/constants/site';
import { teachers } from '@/constants/teachers';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';
import { absoluteUrl } from '@/lib/utils';

export const metadata: Metadata = buildMetadata({
  title: 'Our Teachers',
  description: pageIntros.teachers.description,
  path: '/teachers',
  keywords: ['certified Quran teachers', 'female Quran teacher', 'Ijazah qualified Qari'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Teachers', href: '/teachers' },
];

/** The four checks every applicant must pass before teaching a single class. */
const vettingSteps = [
  {
    icon: ClipboardCheck,
    title: 'Credential verification',
    description:
      'Ijazah, Hifz or Alimah certification is verified directly with the issuing institution — not taken on trust from a CV.',
  },
  {
    icon: Video,
    title: 'Recitation assessment',
    description:
      'Every applicant recites live for our head of Tajweed, who assesses Makharij, Tajweed accuracy and fluency.',
  },
  {
    icon: BadgeCheck,
    title: 'Teaching demonstration',
    description:
      'A full mock lesson with a real student tests patience, clarity of explanation and how corrections are delivered.',
  },
  {
    icon: ShieldCheck,
    title: 'Background check',
    description:
      'Identity and criminal-record checks are completed before any teacher is assigned to a class with a child.',
  },
];

const facultySchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${siteConfig.name} faculty`,
  url: absoluteUrl('/teachers'),
  itemListElement: teachers.map((teacher, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Person',
      name: teacher.name,
      jobTitle: teacher.role,
      description: teacher.bio,
      knowsLanguage: teacher.languages,
      worksFor: { '@type': 'EducationalOrganization', name: siteConfig.name },
    },
  })),
};

export default function TeachersPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.teachers.eyebrow}
        title={pageIntros.teachers.title}
        description={pageIntros.teachers.description}
        crumbs={crumbs}
      />

      <TeachersSection showAll showHeading={false} className="pt-16 sm:pt-20" />

      {/* -------------------------- How we vet teachers -------------------------- */}
      <section className="section-y bg-background-alt" aria-labelledby="vetting-heading">
        <Container>
          <SectionHeading
            eyebrow="Our Standards"
            title={<span id="vetting-heading">Four checks before a first class is taught</span>}
            description="Roughly one applicant in nine completes this process. It is the reason we can say every teacher is qualified — and mean it."
          />

          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vettingSteps.map((step, index) => (
              <RevealItem key={step.title}>
                <article className="group relative flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]">
                  <span className="absolute right-6 top-6 font-display text-3xl font-extrabold text-primary/10 transition-colors duration-500 group-hover:text-primary/20">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <step.icon className="size-6" aria-hidden="true" />
                  </span>

                  <h3 className="font-display text-lg font-bold leading-snug">{step.title}</h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <TestimonialsSection />
      <FreeTrialCta />

      <JsonLd id="ld-teachers" schema={[breadcrumbSchema(crumbs), facultySchema]} />
    </>
  );
}
