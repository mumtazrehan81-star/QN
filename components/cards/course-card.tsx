import { ArrowRight, Clock, Globe, Signal } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Media } from '@/components/ui/media';
import type { Course } from '@/types';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  className?: string;
  /** First row of a grid can opt into eager loading for a better LCP. */
  priority?: boolean;
}

const levelTone = {
  Beginner: 'success',
  Intermediate: 'brand',
  Advanced: 'gold',
  'All Levels': 'neutral',
} as const;

/** Course tile: image, title, summary, key facts and an enrol action. */
export function CourseCard({ course, className, priority = false }: CourseCardProps) {
  const detailHref = `/courses/${course.slug}`;

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card',
        'shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)]',
        'hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]',
        className,
      )}
    >
      <div className="relative">
        <Media
          src={course.image}
          alt={`${course.title} course`}
          aspect="aspect-[16/10]"
          rounded="rounded-none"
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
          imageClassName="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
        />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge tone={levelTone[course.level]}>{course.level}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug">
          {/* Stretched link makes the whole card clickable while keeping one
              accessible name for the link. */}
          <Link href={detailHref} className="after:absolute after:inset-0 after:content-['']">
            <span className="bg-gradient-to-r from-primary to-primary bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              {course.title}
            </span>
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {course.shortDescription}
        </p>

        <dl className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border pt-5 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Duration</dt>
            <dd className="text-muted-foreground">{course.duration}</dd>
          </div>

          <div className="flex items-center gap-2">
            <Signal className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Level</dt>
            <dd className="text-muted-foreground">{course.level}</dd>
          </div>

          <div className="flex items-center gap-2 sm:col-span-2">
            <Globe className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Languages</dt>
            <dd className="text-muted-foreground">{course.languages.join(', ')}</dd>
          </div>
        </dl>

        {/* `mt-auto` keeps the action row aligned across cards of differing height. */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {course.lessonsPerWeek}
          </span>

          {/* Sits above the stretched link so it stays independently clickable. */}
          <Link
            href="/free-trial"
            className={cn(
              'relative z-10 inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-4 py-2',
              'text-sm font-semibold text-primary transition-all duration-300',
              'hover:bg-primary hover:text-primary-foreground',
            )}
          >
            Enroll Now
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only"> in {course.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
