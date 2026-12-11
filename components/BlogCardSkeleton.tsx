export default function BlogCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      {/* Image skeleton */}
      <div className="h-52 w-full animate-pulse bg-gray-200 dark:bg-gray-800" />

      <div className="space-y-4 p-5 animate-pulse">
        {/* Author and date */}
        <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-800" />

        {/* Title */}
        <div className="space-y-2">
          <div className="h-6 w-4/5 rounded bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* Subtitle */}
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* Read More */}
        <div className="h-5 w-24 rounded bg-gray-200 dark:bg-gray-800" />
      </div>
    </article>
  );
}
