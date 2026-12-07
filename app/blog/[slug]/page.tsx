
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

import {
  getBlogs,
  getBlogBySlug,
  getStrapiMediaUrl,
} from "@/lib/strapi";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const blogs = await getBlogs();

  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export default function Page({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 px-6 py-20 text-center text-gray-600 dark:bg-gray-950 dark:text-gray-300">
          <p className="animate-pulse text-lg">
            Loading article...
          </p>
        </main>
      }
    >
      <BlogDetails params={params} />
    </Suspense>
  );
}

async function BlogDetails({ params }: Props) {
  const { slug } = await params;

  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const imageUrl = getStrapiMediaUrl(blog.coverImage?.url);

  const publishedDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date unavailable";

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">
      <article className="mx-auto max-w-5xl px-6 py-12 md:py-20">

        {/* Back navigation */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
        >
          ← Back to Blogs
        </Link>

        {/* Article header */}
        <header className="mx-auto mt-10 max-w-4xl">
          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            Our Blog
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-5xl dark:text-white">
            {blog.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              By {blog.author}
            </span>

            <span className="hidden sm:inline">•</span>

            <time dateTime={blog.publishedAt || undefined}>
              {publishedDate}
            </time>
          </div>
        </header>

        {/* Cover image */}
        {imageUrl && (
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-200 shadow-lg dark:bg-gray-800">
            <Image
              src={imageUrl}
              alt={blog.coverImage?.alternativeText || blog.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Article content */}
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 md:p-12 dark:border-gray-800 dark:bg-gray-900">
          <div
            className="
              prose prose-lg max-w-none
              prose-headings:font-bold
              prose-headings:text-gray-900
              prose-p:leading-8
              prose-p:text-gray-600
              prose-a:text-blue-600
              prose-strong:text-gray-900
              prose-li:text-gray-600
              prose-blockquote:border-blue-500
              prose-blockquote:text-gray-600
              dark:prose-invert
              dark:prose-headings:text-white
              dark:prose-p:text-gray-300
              dark:prose-a:text-blue-400
              dark:prose-strong:text-white
              dark:prose-li:text-gray-300
              dark:prose-blockquote:text-gray-300
            "
          >
            <BlocksRenderer content={blog.content} />
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Explore more articles
          </Link>
        </div>
      </article>
    </main>
  );
}
