import { ArrowUpRight, CalendarDays, Clock } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Media } from '@/components/ui/media';
import type { BlogPost } from '@/types';
import { cn, formatDate } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPost;
  className?: string;
  /** `featured` renders a wider, image-led layout for the first article. */
  variant?: 'default' | 'featured';
  priority?: boolean;
}

export function BlogCard({ post, className, variant = 'default', priority = false }: BlogCardProps) {
  const featured = variant === 'featured';

  return (
    <article
      className={cn(
        'group relative flex h-full overflow-hidden rounded-3xl border border-border bg-card',
        'shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)]',
        'hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]',
        featured ? 'flex-col lg:flex-row' : 'flex-col',
        className,
      )}
    >
      <div className={cn(featured && 'lg:w-1/2')}>
        <Media
          src={post.image}
          alt={post.title}
          aspect={featured ? 'aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[16/10]'}
          rounded="rounded-none"
          priority={priority}
          sizes={featured ? '(min-width: 1024px) 50vw, 92vw' : '(min-width: 1024px) 33vw, 92vw'}
          imageClassName="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
        />
      </div>

      <div className={cn('flex flex-1 flex-col p-6', featured && 'lg:justify-center lg:p-9')}>
        <Badge tone="brand" className="w-fit">
          {post.category}
        </Badge>

        <h3
          className={cn(
            'mt-4 font-display font-bold leading-snug',
            featured ? 'text-2xl lg:text-3xl' : 'text-lg',
          )}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:content-[''] transition-colors group-hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>

        <p
          className={cn(
            'mt-3 text-sm leading-relaxed text-muted-foreground',
            featured ? 'line-clamp-4' : 'line-clamp-3',
          )}
        >
          {post.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {post.readingTime}
          </span>

          <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary">
            Read
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
