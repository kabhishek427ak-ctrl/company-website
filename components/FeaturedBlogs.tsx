import BlogCard from "@/components/BlogCard";
import Link from "next/link";

import { ROUTES } from "@/lib/constants";
import { getFeaturedBlogs } from "@/lib/services/blogs";
import { getStrapiMediaUrl } from "@/lib/services/media";

export default async function FeaturedBlogs() {
  const blogs = await getFeaturedBlogs();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">
            Latest Articles
          </h2>

          <p className="mt-2 text-foreground-secondary">
            Explore our latest news and insights.
          </p>
        </div>

        <Link
          href={ROUTES.blog}
          className="font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
        >
          View All
        </Link>
      </div>

      {blogs.length === 0 ? (
        <p className="text-foreground-muted">No featured articles available.</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.documentId}
              title={blog.title}
              subTitle={blog.subTitle}
              slug={blog.slug}
              author={blog.author}
              publishedAt={blog.publishedAt}
              image={
                blog.coverImage?.url
                  ? getStrapiMediaUrl(blog.coverImage.url)
                  : undefined
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}
