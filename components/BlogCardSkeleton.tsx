export default function BlogCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
    >
      {/* Image skeleton */}
      <div className="h-52 w-full animate-pulse bg-surface-muted" />

      <div className="animate-pulse space-y-4 p-5">
        {/* Author and date */}
        <div className="h-4 w-2/3 rounded bg-surface-muted" />

        {/* Title */}
        <div className="space-y-2">
          <div className="h-6 w-4/5 rounded bg-surface-muted" />
        </div>

        {/* Subtitle */}
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-surface-muted" />
          <div className="h-4 w-3/4 rounded bg-surface-muted" />
        </div>

        {/* Read More */}
        <div className="h-5 w-24 rounded bg-surface-muted" />
      </div>
    </article>
  );
}
