import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold' | 'inverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold ' +
  'transition-all duration-300 ease-[var(--ease-out-soft)] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] ' +
  'disabled:pointer-events-none disabled:opacity-55 ' +
  'active:translate-y-px will-change-transform';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-foreground shadow-[var(--shadow-soft)] ' +
    'hover:bg-primary-hover hover:shadow-[var(--shadow-glow)] hover:-translate-y-0.5',
  secondary:
    'bg-primary-soft text-primary ring-1 ring-inset ring-primary/25 ' +
    'hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]',
  outline:
    'border border-border bg-card text-foreground ' +
    'hover:border-primary/50 hover:text-primary hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]',
  ghost: 'text-foreground hover:bg-muted hover:text-primary',
  gold:
    'bg-accent text-accent-foreground shadow-[var(--shadow-soft)] ' +
    'hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-12px_var(--accent)]',
  inverse:
    'bg-white text-brand-800 shadow-[var(--shadow-soft)] hover:bg-brand-50 hover:-translate-y-0.5',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[0.95rem]',
  lg: 'h-14 px-8 text-base',
};

export function buttonVariants({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className);
}

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant,
  size,
  fullWidth,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, fullWidth, className })}
      {...props}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    /** Set for links that leave the site — adds rel + target automatically. */
    external?: boolean;
  };

/** Anchor styled as a button. Uses next/link for internal client navigation. */
export function ButtonLink({
  href,
  variant,
  size,
  fullWidth,
  className,
  children,
  external,
  ...props
}: ButtonLinkProps) {
  const classes = buttonVariants({ variant, size, fullWidth, className });

  if (external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        className={classes}
        {...(external || href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
