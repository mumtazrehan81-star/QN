import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type BadgeTone = 'brand' | 'gold' | 'neutral' | 'success' | 'outline';

const tones: Record<BadgeTone, string> = {
  brand: 'bg-primary-soft text-primary ring-1 ring-inset ring-primary/20',
  gold: 'bg-accent-soft text-accent ring-1 ring-inset ring-accent/25',
  neutral: 'bg-muted text-muted-foreground ring-1 ring-inset ring-border',
  success: 'bg-success-soft text-success ring-1 ring-inset ring-success/25',
  outline: 'text-foreground ring-1 ring-inset ring-border',
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: LucideIcon;
  className?: string;
}

export function Badge({ children, tone = 'brand', icon: Icon, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        tones[tone],
        className,
      )}
    >
      {Icon ? <Icon className="size-3.5 shrink-0" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
