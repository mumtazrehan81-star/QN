import { ArrowRight } from 'lucide-react';

import { TeacherCard } from '@/components/cards/teacher-card';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { featuredTeachers, teachers as allTeachers } from '@/constants/teachers';
import type { Teacher } from '@/types';
import { cn } from '@/lib/utils';

interface TeachersSectionProps {
  teachers?: Teacher[];
  showAll?: boolean;
  showHeading?: boolean;
  className?: string;
}

export function TeachersSection({
  teachers,
  showAll = false,
  showHeading = true,
  className,
}: TeachersSectionProps) {
  const items = teachers ?? (showAll ? allTeachers : featuredTeachers);

  return (
    <section className={cn('section-y', className)} aria-labelledby="teachers-heading">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Meet Our Teachers"
            title={<span id="teachers-heading">Qualified instructors, matched to your goals</span>}
            description="Ijazah holders, Huffaz and Alimah graduates — each verified through a recitation assessment, a teaching demo and a background check before their first class."
          />
        ) : null}

        <RevealGroup
          className={cn('grid gap-6 sm:grid-cols-2 lg:grid-cols-4', showHeading && 'mt-14')}
        >
          {items.map((teacher, index) => (
            <RevealItem key={teacher.slug} className="h-full">
              <TeacherCard teacher={teacher} priority={index < 4} />
            </RevealItem>
          ))}
        </RevealGroup>

        {!showAll ? (
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/teachers" variant="outline" size="lg">
              Meet the full faculty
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
