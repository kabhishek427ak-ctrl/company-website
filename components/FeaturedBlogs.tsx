import BlogCard from "@/components/BlogCard";
import Link from "next/link";

import { getFeaturedBlogs, getStrapiMediaUrl } from "@/lib/strapi";

export default async function FeaturedBlogs() {
  const blogs = await getFeaturedBlogs();

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold">Latest Articles</h2>

          <p className="text-gray-600 mt-2">
            Explore our latest news and insights.
          </p>
        </div>

        <Link
          href="/blog"
          className="text-blue-600 font-semibold hover:underline"
        >
          View All
        </Link>
      </div>

      {blogs.length === 0 ? (
        <p>No featured articles available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
