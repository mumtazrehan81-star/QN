import { Quote, Target, Telescope } from 'lucide-react';
import type { Metadata } from 'next';

import { ContactCta } from '@/components/sections/contact-cta';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { Stats } from '@/components/sections/stats';
import { TeachersSection } from '@/components/sections/teachers-section';
import { WhyChooseUs } from '@/components/sections/why-choose-us';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { Media } from '@/components/ui/media';
import { PageHeader } from '@/components/ui/page-header';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { academyValues, milestones } from '@/constants/marketing';
import { siteConfig } from '@/constants/site';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'About Us',
  description: pageIntros.about.description,
  path: '/about',
  keywords: ['about Noor Quran Academy', 'certified Quran teachers', 'online Quran institute'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.about.eyebrow}
        title={pageIntros.about.title}
        description={pageIntros.about.description}
        crumbs={crumbs}
      />

      {/* ------------------------------- Our story ------------------------------ */}
      <section className="section-y" aria-labelledby="story-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="right">
              <Media
                src="/images/about/about-story.jpg"
                alt="Students and teachers connected across the world in live online Quran classes"
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="shadow-[var(--shadow-card)]"
              />
            </Reveal>

            <Reveal direction="left" className="flex flex-col gap-5">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary ring-1 ring-inset ring-primary/20">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent" />
                Our Story
              </span>

              <h2 id="story-heading" className="text-3xl leading-tight sm:text-4xl">
                It started with ten students and one very simple problem
              </h2>

              <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  In {siteConfig.founded}, a group of families in the UK could not find a qualified
                  Quran teacher within a reasonable distance of home. The teachers existed — they
                  were simply in another country.
                </p>
                <p>
                  We began by connecting ten of those families with two instructors in Cairo. The
                  lessons were private, live, and scheduled around school runs and shift work. Within
                  a year the waiting list was longer than the roster.
                </p>
                <p>
                  Twelve years later the model has not changed, only the scale. Over 4,800 students
                  in 32 countries now study with 65+ certified teachers — still one-to-one, still
                  built around the student&apos;s week rather than an institution&apos;s timetable.
                </p>
              </div>

              <figure className="mt-2 rounded-3xl border-l-4 border-primary bg-primary-soft/60 p-6">
                <Quote className="size-6 text-primary" aria-hidden="true" />
                <blockquote className="mt-3 font-display text-lg font-semibold leading-relaxed text-foreground">
                  The best of you are those who learn the Quran and teach it.
                </blockquote>
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  — Sahih al-Bukhari
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      <Stats />

      {/* --------------------------- Mission & vision --------------------------- */}
      <section className="section-y bg-background-alt" aria-labelledby="mission-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="right" className="flex flex-col gap-8">
              <h2 id="mission-heading" className="text-3xl leading-tight sm:text-4xl">
                What we are working towards
              </h2>

              <div className="flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Target className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">Our mission</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    To make correct, verified Quran education available to every Muslim family —
                    regardless of where they live, what language they speak at home, or how
                    unpredictable their week is.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <Telescope className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">Our vision</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    A generation that reads the Quran with confidence and understanding — taught by
                    instructors whose qualifications can be verified, not merely claimed.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left">
              <Media
                src="/images/about/about-mission.jpg"
                alt="Geometric Islamic artwork representing the academy's mission"
                aspect="aspect-square"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="shadow-[var(--shadow-card)]"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* -------------------------------- Values -------------------------------- */}
      <section className="section-y" aria-labelledby="values-heading">
        <Container>
          <SectionHeading
            eyebrow="Our Values"
            title={<span id="values-heading">Four principles we will not trade away</span>}
            description="They determine who we hire, how we price, and what we tell a parent when the honest answer is not the one they hoped for."
          />

          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {academyValues.map((value) => (
              <RevealItem key={value.title}>
                <article className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <value.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ------------------------------- Milestones ------------------------------ */}
      <section className="section-y bg-background-alt" aria-labelledby="timeline-heading">
        <Container size="narrow">
          <SectionHeading
            eyebrow="Our Journey"
            title={<span id="timeline-heading">Twelve years, one step at a time</span>}
            align="left"
          />

          <RevealGroup className="relative mt-14" stagger={0.1}>
            {/* Vertical spine of the timeline. */}
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[1.15rem] top-2 w-px bg-gradient-to-b from-primary/50 via-primary/25 to-transparent"
            />

            <ol className="flex flex-col gap-9">
              {milestones.map((milestone) => (
                <RevealItem key={milestone.year} as="li">
                  <div className="relative flex gap-6 pl-0">
                    <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 border-primary/30 bg-card font-display text-[0.65rem] font-extrabold text-primary shadow-[var(--shadow-soft)]">
                      {milestone.year.slice(2)}
                    </span>

                    <div className="pt-1">
                      <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-primary">
                        {milestone.year}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold">{milestone.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </ol>
          </RevealGroup>
        </Container>
      </section>

      <WhyChooseUs limit={4} />
      <TeachersSection className="bg-background-alt" />
      <FreeTrialCta />
      <ContactCta className="bg-background-alt" />

      <JsonLd id="ld-about" schema={breadcrumbSchema(crumbs)} />
    </>
  );
}
