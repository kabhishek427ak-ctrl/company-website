import BlogCard from "@/components/BlogCard";
import { ROUTES } from "@/lib/constants";
import { getStrapiMediaUrl } from "@/lib/services/media";
import type { BlogPost } from "@/lib/types";

type BlogListProps = {
  blogs: BlogPost[];
  query?: string;
};

export default function BlogList({ blogs, query = "" }: BlogListProps) {
  const normalizedQuery = query.trim().toLowerCase();
  const filteredBlogs = normalizedQuery
    ? blogs.filter((blog) =>
        [blog.title, blog.subTitle, blog.author].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        ),
      )
    : blogs;

  return (
    <>
      <form
        action={ROUTES.blog}
        method="get"
        className="mx-auto mb-10 flex max-w-xl gap-3"
      >
        <label htmlFor="blog-search" className="sr-only">
          Search blog posts
        </label>
        <input
          id="blog-search"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Search blogs by title, author..."
          className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-5 py-3 text-foreground outline-none placeholder:text-foreground-muted focus:border-primary focus:ring-2 focus:ring-ring/30"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
        >
          Search
        </button>
      </form>

      {filteredBlogs.length === 0 ? (
        <p className="py-10 text-center text-foreground-muted">
          No matching blog posts found.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {filteredBlogs.map((blog, index) => (
            <BlogCard
              key={blog.documentId}
              title={blog.title}
              subTitle={blog.subTitle}
              slug={blog.slug}
              author={blog.author}
              publishedAt={blog.publishedAt}
              image={getStrapiMediaUrl(blog.coverImage?.url)}
              priority={index === 0}
            />
          ))}
        </div>
      )}
    </>
  );
}
