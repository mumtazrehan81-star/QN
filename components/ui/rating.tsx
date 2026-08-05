import { Star } from 'lucide-react';

import { cn } from '@/lib/utils';

interface RatingProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  showValue?: boolean;
  reviews?: number;
  className?: string;
}

/**
 * Accessible star rating. The stars are decorative; the real value is exposed
 * to assistive technology through a single visually hidden sentence.
 */
export function Rating({
  value,
  max = 5,
  size = 'sm',
  showValue = false,
  reviews,
  className,
}: RatingProps) {
  const starSize = size === 'sm' ? 'size-3.5' : 'size-4';

  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: max }, (_, index) => {
          const filled = index + 1 <= Math.round(value);
          return (
            <Star
              key={index}
              className={cn(
                starSize,
                filled ? 'fill-accent text-accent' : 'fill-transparent text-sand-400/60',
              )}
              strokeWidth={1.75}
            />
          );
        })}
      </span>

      {showValue ? (
        <span className="text-sm font-semibold text-foreground">{value.toFixed(1)}</span>
      ) : null}

      {typeof reviews === 'number' ? (
        <span className="text-sm text-muted-foreground">({reviews})</span>
      ) : null}

      <span className="sr-only">
        Rated {value} out of {max}
        {typeof reviews === 'number' ? ` from ${reviews} reviews` : ''}
      </span>
    </span>
  );
}
