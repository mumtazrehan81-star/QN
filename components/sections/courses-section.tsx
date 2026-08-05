import { ArrowRight } from 'lucide-react';

import { CourseCard } from '@/components/cards/course-card';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { courses as allCourses, featuredCourses } from '@/constants/courses';
import type { Course } from '@/types';
import { cn } from '@/lib/utils';

interface CoursesSectionProps {
  courses?: Course[];
  showAll?: boolean;
  showHeading?: boolean;
  className?: string;
}

/** Course grid. Used both on the homepage (featured) and /courses (all). */
export function CoursesSection({
  courses,
  showAll = false,
  showHeading = true,
  className,
}: CoursesSectionProps) {
  const items = courses ?? (showAll ? allCourses : featuredCourses);

  return (
    <section
      className={cn('section-y bg-background-alt', className)}
      aria-labelledby="courses-heading"
    >
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Our Courses"
            title={<span id="courses-heading">Programmes built around where you are today</span>}
            description="Every course is taught one-to-one and paced to the student. Start at your real level — not the level a syllabus assumes."
          />
        ) : null}

        <RevealGroup
          className={cn(
            'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
            showHeading && 'mt-14',
          )}
        >
          {items.map((course, index) => (
            <RevealItem key={course.slug} className="h-full">
              <CourseCard course={course} priority={index < 3} />
            </RevealItem>
          ))}
        </RevealGroup>

        {!showAll ? (
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/courses" variant="outline" size="lg">
              View all courses
              <ArrowRight
                className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
