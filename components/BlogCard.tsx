import Image from "next/image";
import Link from "next/link";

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
    <article className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">

      {image && (
        <Image
          src={image}
          alt={title}
          width={600}
          height={400}
          unoptimized
          loading={priority ? "eager" : "lazy"}
          className="w-full h-52 object-cover"
        />
      )}

      <div className="p-5">
        <p className="text-sm text-gray-500 mb-2">
          {author} ·{" "}
          {publishedAt
            ? new Date(publishedAt).toLocaleDateString()
            : "Date unavailable"}
        </p>

        <h2 className="text-xl font-bold mb-3">
          {title}
        </h2>

        <p className="text-gray-600 mb-4">
          {subTitle}
        </p>

        <Link
          href={`/blog/${slug}`}
          className="text-blue-600 font-semibold hover:underline"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}