interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-app-surface-muted motion-reduce:animate-none ${className}`}
    />
  );
}

interface SliderSkeletonProps {
  loadingLabel: string;
}

export function SliderSkeleton({ loadingLabel }: SliderSkeletonProps) {
  return (
    <section
      aria-busy="true"
      aria-label={loadingLabel}
      className="relative isolate h-80 overflow-hidden rounded-2xl border border-slate-200 bg-app-surface shadow-2xl dark:border-white/6 md:h-90"
    >
      <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
    </section>
  );
}

interface MediaGridSkeletonProps {
  title?: string;
  loadingLabel: string;
}

export function MediaGridSkeleton({
  title,
  loadingLabel,
}: MediaGridSkeletonProps) {
  return (
    <section aria-busy="true" aria-label={loadingLabel} className="mt-6">
      {title && (
        <h2 className="border-l-[3px] border-app-accent pl-2 text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h2>
      )}

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <article
            key={index}
            aria-hidden="true"
            className="h-full min-h-55 overflow-hidden rounded-xl border border-slate-200 bg-app-surface shadow-[0_12px_26px_rgba(0,0,0,.08)] dark:border-white/5 dark:shadow-[0_12px_26px_rgba(0,0,0,.18)]"
          >
            <Skeleton className="h-34 w-full rounded-none sm:h-38" />
            <div className="space-y-2 px-3 py-3">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="mt-3 h-3 w-full" />
              <Skeleton className="h-3 w-5/6" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
