export default function BlogDetailsLoading() {
  return (
    <main
      aria-busy="true"
      className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white"
    >
      <div role="status" className="sr-only">
        Loading blog article...
      </div>

      <article className="mx-auto max-w-5xl px-6 py-12 md:py-20 animate-pulse">
        {/* Back navigation */}
        <div className="h-10 w-36 rounded-full border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900" />

        {/* Article header */}
        <header className="mx-auto mt-10 max-w-4xl">
          {/* Category badge */}
          <div className="h-7 w-24 rounded-full bg-blue-100 dark:bg-blue-950" />

          {/* Title */}
          <div className="mt-6 space-y-3">
            <div className="h-10 w-full rounded bg-gray-200 dark:bg-gray-800 md:h-14" />
            <div className="h-10 w-4/5 rounded bg-gray-200 dark:bg-gray-800 md:h-14" />
          </div>

          {/* Author and date */}
          <div className="mt-6 flex gap-4">
            <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-800" />
          </div>
        </header>

        {/* Cover image: 16:9 */}
        <div className="mt-10 aspect-[16/9] w-full rounded-2xl bg-gray-200 shadow-lg dark:bg-gray-800" />

        {/* Article content card */}
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 md:p-12 dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-5">
            {/* Paragraph 1 */}
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-800" />
            </div>

            {/* Heading */}
            <div className="h-7 w-2/3 rounded bg-gray-200 dark:bg-gray-800" />

            {/* Paragraph 2 */}
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-4/5 rounded bg-gray-200 dark:bg-gray-800" />
            </div>

            {/* Heading */}
            <div className="h-7 w-1/2 rounded bg-gray-200 dark:bg-gray-800" />

            {/* Paragraph 3 */}
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-11/12 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="mt-12 flex justify-center">
          <div className="h-5 w-48 rounded bg-gray-200 dark:bg-gray-800" />
        </div>
      </article>
    </main>
  );
}
