import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/lib/constants";
import { formatDate } from "@/lib/utils/formatDate";

type BlogCardProps = {
  title: string;
  subTitle: string;
  slug: string;
  author: string;
  publishedAt: string | null;
  image?: string;
  priority?: boolean;
};

export default function BlogCard({
  title,
  subTitle,
  slug,
  author,
  publishedAt,
  image,
  priority = false,
}: BlogCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
      {image && (
        <Image
          src={image}
          alt={title}
          width={600}
          height={400}
          loading={priority ? "eager" : "lazy"}
          className="h-52 w-full object-cover"
        />
      )}

      <div className="p-5">
        <p className="mb-2 text-sm text-foreground-muted">
          {author} · {formatDate(publishedAt)}
        </p>

        <h2 className="mb-3 text-xl font-bold text-foreground">{title}</h2>

        <p className="mb-4 text-foreground-secondary">{subTitle}</p>

        <Link
          href={ROUTES.blogPost(slug)}
          className="font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
