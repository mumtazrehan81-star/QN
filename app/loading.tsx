import { Container } from '@/components/ui/container';

/**
 * Route-level loading skeleton. Mirrors the interior page layout so the
 * transition from skeleton to content involves no layout shift.
 */
export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="pb-24 pt-32">
      <span className="sr-only">Loading page…</span>

      <Container>
        <div className="flex flex-col gap-4">
          <div className="h-6 w-40 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-full max-w-2xl animate-pulse rounded-2xl bg-muted" />
          <div className="h-12 w-3/4 max-w-xl animate-pulse rounded-2xl bg-muted" />
          <div className="mt-2 h-5 w-full max-w-lg animate-pulse rounded-full bg-muted" />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6"
            >
              <div className="aspect-[16/10] w-full animate-pulse rounded-2xl bg-muted" />
              <div className="h-5 w-2/3 animate-pulse rounded-full bg-muted" />
              <div className="h-4 w-full animate-pulse rounded-full bg-muted" />
              <div className="h-4 w-5/6 animate-pulse rounded-full bg-muted" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
