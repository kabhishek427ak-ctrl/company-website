import type { Metadata } from "next";

import BlogList from "@/components/BlogList";
import Badge from "@/components/ui/Badge";
import PageShell from "@/components/ui/PageShell";
import { ROUTES } from "@/lib/constants";
import { getBlogs } from "@/lib/services/blogs";

export function generateMetadata(): Metadata {
  return {
    title: "Blog",
    description:
      "Explore our latest articles, industry insights, tutorials, and ideas.",
    alternates: { canonical: ROUTES.blog },
  };
}

type BlogPageProps = {
  searchParams?: Promise<{
    q?: string | string[] | undefined;
  }>;
};

export default async function Blog({ searchParams }: BlogPageProps = {}) {
  const blogs = await getBlogs();
  const queryParam = (await searchParams)?.q;
  const query = Array.isArray(queryParam)
    ? (queryParam[0] ?? "")
    : (queryParam ?? "");

  return (
    <PageShell>
      {/* Blog Header */}
      <section className="border-b border-border bg-surface px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <Badge size="xs">Our Blog</Badge>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Insights & <span className="text-primary">Ideas</span>
          </h1>

          <p className="mt-5 text-base leading-7 text-foreground-secondary md:text-lg">
            Explore our latest articles, industry insights, tutorials, and ideas
            to help you stay ahead in the digital world.
          </p>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-foreground">
            Latest Articles
          </h2>

          <p className="mt-2 text-foreground-secondary">
            Discover our latest thoughts and updates.
          </p>
        </div>

        <BlogList blogs={blogs} query={query} />
      </section>
    </PageShell>
  );
}
