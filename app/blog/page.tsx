import LiveBlogFeed from "@/components/LiveBlogFeed";

export default function Blog() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">
      {/* Blog Header */}
      <section className="border-b border-gray-200 bg-white px-6 py-16 text-center dark:border-gray-800 dark:bg-gray-900 md:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            Our Blog
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl dark:text-white">
            Insights &{" "}
            <span className="text-blue-600 dark:text-blue-400">Ideas</span>
          </h1>

          <p className="mt-5 text-base leading-7 text-gray-600 md:text-lg dark:text-gray-300">
            Explore our latest articles, industry insights, tutorials, and ideas
            to help you stay ahead in the digital world.
          </p>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Latest Articles
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Discover our latest thoughts and updates.
          </p>
        </div>

        <LiveBlogFeed />
      </section>
    </main>
  );
}
