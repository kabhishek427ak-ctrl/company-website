import { Suspense } from "react";
import Image from "next/image";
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
    <Suspense fallback={<p className="p-10">Loading article...</p>}>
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

  const imageUrl = getStrapiMediaUrl(
    blog.coverImage?.url
  );

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-4">
        {blog.title}
      </h1>

      <p className="text-gray-500 mb-8">
        {blog.author} ·{" "}
        {blog.publishedAt
          ? new Date(blog.publishedAt).toLocaleDateString()
          : "Date unavailable"}
      </p>

      {imageUrl && (
        <Image
          src={imageUrl}
          alt={blog.title}
          width={1200}
          height={700}
          unoptimized
          className="w-full max-h-96 object-cover rounded-xl mb-8"
        />
      )}

      <article className="prose max-w-none">
        <BlocksRenderer content={blog.content} />
      </article>
    </main>
  );
}