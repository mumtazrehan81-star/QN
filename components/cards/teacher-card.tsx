import { GraduationCap, Languages, Timer } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';
import { Media } from '@/components/ui/media';
import { Rating } from '@/components/ui/rating';
import type { Teacher } from '@/types';
import { cn } from '@/lib/utils';

interface TeacherCardProps {
  teacher: Teacher;
  className?: string;
  priority?: boolean;
}

/** Faculty tile: photo, credentials, languages, rating and a booking action. */
export function TeacherCard({ teacher, className, priority = false }: TeacherCardProps) {
  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card',
        'shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)]',
        'hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]',
        className,
      )}
    >
      <div className="relative">
        <Media
          src={teacher.image}
          alt={`Portrait of ${teacher.name}`}
          aspect="aspect-square"
          rounded="rounded-none"
          priority={priority}
          sizes="(min-width: 1280px) 24vw, (min-width: 768px) 45vw, 92vw"
          imageClassName="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
          overlay
        />

        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
          <Badge tone="gold">{teacher.gender === 'female' ? 'Female tutor' : 'Male tutor'}</Badge>
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-brand-900 shadow-sm dark:bg-brand-950/90 dark:text-white">
            {teacher.experience}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold leading-snug">{teacher.name}</h3>
        <p className="mt-1 text-sm font-semibold text-primary">{teacher.role}</p>

        <Rating value={teacher.rating} showValue reviews={teacher.reviews} className="mt-3" />

        <dl className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm text-muted-foreground">
          <div className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Qualification</dt>
            <dd>{teacher.qualification}</dd>
          </div>

          <div className="flex items-start gap-2">
            <Timer className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Experience</dt>
            <dd>{teacher.experience} of teaching experience</dd>
          </div>

          <div className="flex items-start gap-2">
            <Languages className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Languages</dt>
            <dd>{teacher.languages.join(', ')}</dd>
          </div>
        </dl>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {teacher.specialities.map((speciality) => (
            <li key={speciality}>
              <Badge tone="neutral">{speciality}</Badge>
            </li>
          ))}
        </ul>

        {/* `mt-auto` keeps the action aligned across cards of differing height. */}
        <div className="mt-auto pt-6">
          <ButtonLink href="/free-trial" variant="secondary" size="sm" fullWidth>
            Book a class
            <span className="sr-only"> with {teacher.name}</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
