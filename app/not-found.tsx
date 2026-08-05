import { ArrowLeft, BookOpen, Home, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const suggestions = [
  { href: '/courses', label: 'Browse our courses', icon: BookOpen },
  { href: '/free-trial', label: 'Book a free trial', icon: ArrowLeft },
  { href: '/contact', label: 'Contact the academy', icon: Phone },
];

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden py-32 sm:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10 glow-radial opacity-60" />
      <div
        aria-hidden="true"
        className="pattern-islamic absolute inset-0 -z-10 opacity-[0.05] dark:opacity-[0.09]"
      />

      <Container className="flex flex-col items-center text-center">
        <p className="font-display text-[6rem] font-extrabold leading-none text-gradient-brand sm:text-[8rem]">
          404
        </p>

        <h1 className="mt-4 text-3xl sm:text-4xl">This page could not be found</h1>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
          The link may be out of date, or the page may have moved. Everything below is still exactly
          where you left it.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            <Home className="size-5" aria-hidden="true" />
            Back to homepage
          </ButtonLink>

          <ButtonLink href="/courses" variant="outline" size="lg">
            Explore courses
          </ButtonLink>
        </div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {suggestions.map((suggestion) => (
            <li key={suggestion.href}>
              <Link
                href={suggestion.href}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
              >
                <suggestion.icon className="size-4" aria-hidden="true" />
                {suggestion.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
