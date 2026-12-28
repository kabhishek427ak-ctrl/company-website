import BlogCardSkeleton from "@/components/BlogCardSkeleton";

export default function BlogLoading() {
  return (
    <main
      aria-busy="true"
      className="flex min-h-screen items-center justify-center bg-background px-6 py-16"
    >
      <div className="w-full max-w-7xl">
        <p role="status" className="sr-only animate-pulse">
          Loading blogs...
        </p>

        {/* Blog heading skeleton */}
        <div className="mb-10 space-y-3">
          <div className="mx-auto h-9 w-56 animate-pulse rounded bg-surface-muted" />
          <div className="mx-auto h-4 w-80 max-w-full animate-pulse rounded bg-surface-muted" />
        </div>

        {/* Blog cards skeleton */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
