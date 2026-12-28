export default function BlogDetailsLoading() {
  return (
    <main
      aria-busy="true"
      className="min-h-screen bg-background text-foreground"
    >
      <div role="status" className="sr-only">
        Loading blog article...
      </div>

      <article className="mx-auto max-w-5xl animate-pulse px-6 py-12 md:py-20">
        {/* Back navigation */}
        <div className="h-10 w-36 rounded-full border border-border bg-surface" />

        {/* Article header */}
        <header className="mx-auto mt-10 max-w-4xl">
          {/* Category badge */}
          <div className="h-7 w-24 rounded-full bg-primary/10" />

          {/* Title */}
          <div className="mt-6 space-y-3">
            <div className="h-10 w-full rounded bg-surface-muted md:h-14" />
            <div className="h-10 w-4/5 rounded bg-surface-muted md:h-14" />
          </div>

          {/* Author and date */}
          <div className="mt-6 flex gap-4">
            <div className="h-4 w-32 rounded bg-surface-muted" />
            <div className="h-4 w-28 rounded bg-surface-muted" />
          </div>
        </header>

        {/* Cover image: 16:9 */}
        <div className="mt-10 aspect-[16/9] w-full rounded-2xl bg-surface-muted shadow-lg" />

        {/* Article content card */}
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10 md:p-12">
          <div className="space-y-5">
            {/* Paragraph 1 */}
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-surface-muted" />
              <div className="h-4 w-full rounded bg-surface-muted" />
              <div className="h-4 w-5/6 rounded bg-surface-muted" />
            </div>

            {/* Heading */}
            <div className="h-7 w-2/3 rounded bg-surface-muted" />

            {/* Paragraph 2 */}
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-surface-muted" />
              <div className="h-4 w-full rounded bg-surface-muted" />
              <div className="h-4 w-4/5 rounded bg-surface-muted" />
            </div>

            {/* Heading */}
            <div className="h-7 w-1/2 rounded bg-surface-muted" />

            {/* Paragraph 3 */}
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-surface-muted" />
              <div className="h-4 w-11/12 rounded bg-surface-muted" />
              <div className="h-4 w-3/4 rounded bg-surface-muted" />
            </div>
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="mt-12 flex justify-center">
          <div className="h-5 w-48 rounded bg-surface-muted" />
        </div>
      </article>
    </main>
  );
}
