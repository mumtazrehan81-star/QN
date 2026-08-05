'use client';

import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useEffect } from 'react';

import { Button, ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

/**
 * Route-level error boundary. Shows a recoverable message rather than a blank
 * screen, and reports the digest so the failure can be traced in logs.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Route error:', error);
  }, [error]);

  return (
    <section className="py-32 sm:py-40">
      <Container className="flex flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-danger-soft text-danger">
          <AlertTriangle className="size-8" aria-hidden="true" />
        </span>

        <h1 className="mt-6 text-3xl sm:text-4xl">Something went wrong</h1>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
          We hit an unexpected problem loading this page. Trying again usually resolves it — if not,
          our team is one message away.
        </p>

        {error.digest ? (
          <p className="mt-3 text-xs text-muted-foreground">
            Reference: <code className="font-mono">{error.digest}</code>
          </p>
        ) : null}

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            <RotateCcw className="size-5" aria-hidden="true" />
            Try again
          </Button>

          <ButtonLink href="/contact" variant="outline" size="lg">
            Contact support
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
