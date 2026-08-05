import Image from 'next/image';

import { getBlurDataURL } from '@/lib/blur-data';
import { cn } from '@/lib/utils';

interface MediaProps {
  src: string;
  alt: string;
  /** Tailwind aspect-ratio class, e.g. `aspect-[4/3]`. */
  aspect?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  /** Set on genuinely above-the-fold imagery only — everything else lazy-loads. */
  priority?: boolean;
  /** Adds a subtle brand gradient wash for imagery sitting under text. */
  overlay?: boolean;
  rounded?: string;
}

/**
 * Project-wide image wrapper.
 *
 * Handles the three things every image on the site needs: a reserved aspect
 * ratio (so nothing shifts during load), a generated blur-up placeholder, and
 * correct `sizes` for responsive srcset selection.
 */
export function Media({
  src,
  alt,
  aspect = 'aspect-[4/3]',
  className,
  imageClassName,
  sizes = '(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw',
  priority = false,
  overlay = false,
  rounded = 'rounded-3xl',
}: MediaProps) {
  const blurDataURL = getBlurDataURL(src);

  return (
    <div className={cn('relative overflow-hidden bg-muted', aspect, rounded, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        placeholder={blurDataURL ? 'blur' : 'empty'}
        blurDataURL={blurDataURL}
        className={cn('object-cover', imageClassName)}
      />

      {overlay ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/15 to-transparent"
        />
      ) : null}
    </div>
  );
}
