import { ArrowRight, CalendarDays, Check, Clock, Globe, Signal, Users } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CourseCard } from '@/components/cards/course-card';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { TeachersSection } from '@/components/sections/teachers-section';
import { Badge } from '@/components/ui/badge';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { Media } from '@/components/ui/media';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { courses, getCourseBySlug } from '@/constants/courses';
import { breadcrumbSchema, courseSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render every course page at build time. */
export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return { title: 'Course not found', robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: `${course.title} — Online Course`,
    description: course.shortDescription,
    path: `/courses/${course.slug}`,
    image: course.image,
    keywords: [course.title, `${course.title} online`, ...course.languages],
  });
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) notFound();

  const related = courses.filter((item) => item.slug !== course.slug).slice(0, 3);

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Courses', href: '/courses' },
    { name: course.title, href: `/courses/${course.slug}` },
  ];

  const facts = [
    { icon: Clock, label: 'Duration', value: course.duration },
    { icon: Signal, label: 'Level', value: course.level },
    { icon: CalendarDays, label: 'Frequency', value: course.lessonsPerWeek },
    { icon: Users, label: 'Suitable for', value: course.ageGroup },
    { icon: Globe, label: 'Languages', value: course.languages.join(', ') },
  ];

  return (
    <>
      {/* --------------------------------- Hero --------------------------------- */}
      <section className="relative isolate overflow-hidden border-b border-border bg-background-alt pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="absolute inset-0 -z-10 glow-radial opacity-60" />
        <div
          aria-hidden="true"
          className="pattern-islamic absolute inset-0 -z-10 opacity-[0.05] dark:opacity-[0.09]"
        />

        <Container>
          <Breadcrumbs items={crumbs} />

          <div className="mt-6 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="right" className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                <Badge tone="brand">{course.level}</Badge>
                <Badge tone="gold">{course.duration}</Badge>
                <Badge tone="neutral">{course.ageGroup}</Badge>
              </div>

              <h1 className="text-4xl leading-[1.1] sm:text-5xl">{course.title}</h1>

              <p className="text-lg leading-relaxed text-muted-foreground">{course.description}</p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <ButtonLink href="/free-trial" size="lg">
                  Enroll — start free
                  <ArrowRight
                    className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>

                <ButtonLink href="/pricing" variant="outline" size="lg">
                  See pricing
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal direction="left">
              <Media
                src={course.image}
                alt={`${course.title} course`}
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 45vw, 92vw"
                priority
                className="shadow-[var(--shadow-card)]"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ------------------------------ Course facts ----------------------------- */}
      <section className="border-b border-border bg-card py-8" aria-label="Course details">
        <Container>
          <dl className="grid gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <fact.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-foreground">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* --------------------------- Outcomes + syllabus -------------------------- */}
      <section className="section-y" aria-labelledby="outcomes-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal direction="right" className="lg:sticky lg:top-28">
                <h2 id="outcomes-heading" className="text-3xl leading-tight sm:text-4xl">
                  What you will be able to do
                </h2>

                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Progress is assessed against these outcomes, not against pages turned. Your teacher
                  reports on them in every written update.
                </p>

                <ul className="mt-8 flex flex-col gap-4">
                  {course.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-[0.95rem] leading-relaxed text-muted-foreground">
                        {outcome}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal direction="left">
                <h2 className="text-2xl font-bold sm:text-3xl">Course curriculum</h2>

                <ol className="mt-8 flex flex-col gap-4">
                  {course.curriculum.map((module, index) => (
                    <li
                      key={module.title}
                      className="group flex gap-5 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-card)]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-soft font-display text-base font-extrabold text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <div>
                        <h3 className="font-display text-base font-bold">{module.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {module.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <TeachersSection className="bg-background-alt" />
      <FreeTrialCta />

      {/* ----------------------------- Related courses ---------------------------- */}
      <section className="section-y bg-background-alt" aria-labelledby="related-heading">
        <Container>
          <SectionHeading
            eyebrow="Continue Exploring"
            title={<span id="related-heading">Other courses students combine with this one</span>}
          />

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <RevealItem key={item.slug} className="h-full">
                <CourseCard course={item} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <JsonLd
        id={`ld-course-${course.slug}`}
        schema={[courseSchema(course), breadcrumbSchema(crumbs)]}
      />
    </>
  );
}
