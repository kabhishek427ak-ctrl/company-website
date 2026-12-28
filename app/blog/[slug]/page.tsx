import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

import BackLink from "@/components/ui/BackLink";
import Badge from "@/components/ui/Badge";
import PageShell from "@/components/ui/PageShell";
import { EMPTY_CONTENT_SLUG, ROUTES, SITE } from "@/lib/constants";
import { getBlogBySlug, getBlogs } from "@/lib/services/blogs";
import { getStrapiMediaUrl } from "@/lib/services/media";
import { formatDate } from "@/lib/utils/formatDate";

type Props = {
  params: Promise<{ slug: string }>;
};

type Blog = NonNullable<Awaited<ReturnType<typeof getBlogBySlug>>>;

export async function generateStaticParams() {
  const blogs = await getBlogs();

  if (blogs.length === 0) {
    return [{ slug: EMPTY_CONTENT_SLUG }];
  }

  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (slug === EMPTY_CONTENT_SLUG) {
    return {
      title: "Blog Not Found",
      robots: { index: false, follow: false },
    };
  }

  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = blog.title;
  const description = `Read ${blog.title} on ${SITE.name}.`;
  const canonicalUrl = ROUTES.blogPost(encodeURIComponent(slug));
  const imageUrl = getStrapiMediaUrl(blog.coverImage?.url);

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonicalUrl,
      siteName: SITE.name,
      locale: SITE.locale,
      publishedTime: blog.publishedAt || undefined,
      authors: blog.author ? [blog.author] : undefined,
      images: imageUrl
        ? [{ url: imageUrl, alt: blog.coverImage?.alternativeText || title }]
        : undefined,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  if (slug === EMPTY_CONTENT_SLUG) {
    notFound();
  }

  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return <BlogDetails blog={blog} />;
}

export function BlogDetails({ blog }: { blog: Blog }) {
  const imageUrl = getStrapiMediaUrl(blog.coverImage?.url);

  return (
    <PageShell>
      <article className="mx-auto max-w-5xl px-6 py-12 md:py-20">
        <BackLink href={ROUTES.blog}>Back to Blogs</BackLink>

        <header className="mx-auto mt-10 max-w-4xl">
          <Badge size="xs">Our Blog</Badge>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
            {blog.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground-muted">
            <span className="font-semibold text-foreground-secondary">
              By {blog.author}
            </span>
            <span className="hidden sm:inline">•</span>
            <time dateTime={blog.publishedAt || undefined}>
              {formatDate(blog.publishedAt)}
            </time>
          </div>
        </header>

        {imageUrl && (
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface-muted shadow-lg">
            <Image
              src={imageUrl}
              alt={blog.coverImage?.alternativeText || blog.title}
              fill
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10 md:p-12">
          <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-p:leading-8 prose-p:text-foreground-secondary prose-a:font-medium prose-a:text-primary prose-strong:text-foreground prose-li:text-foreground-secondary prose-blockquote:border-primary prose-blockquote:text-foreground-secondary prose-hr:border-border">
            <BlocksRenderer content={blog.content} />
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href={ROUTES.blog}
            className="inline-flex items-center gap-2 font-semibold text-primary transition hover:text-primary-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
          >
            ← Explore more articles
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
