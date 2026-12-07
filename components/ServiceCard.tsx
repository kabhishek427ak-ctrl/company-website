
import Link from "next/link";
import Image from "next/image";

type ServiceCardProps = {
  title: string;
  description: string;
  price: string;
  slug: string;
  image?: string;
};

export default function ServiceCard({
  title,
  description,
  price,
  slug,
  image,
}: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-700">

      {/* Service Image */}
      <div className="relative h-56 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            unoptimized
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-5xl text-blue-500">✦</span>
          </div>
        )}

        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur dark:bg-gray-950/90 dark:text-blue-300">
          Our Services
        </div>
      </div>

      {/* Service Content */}
      <div className="flex flex-1 flex-col p-6">

        <h2 className="text-xl font-bold tracking-tight text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
          {title}
        </h2>

        <p className="mt-3 flex-1 text-sm leading-7 text-gray-600 dark:text-gray-400">
          {description}
        </p>

        {/* Pricing */}
        <div className="mt-6 border-t border-gray-100 pt-5 dark:border-gray-800">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Pricing
          </p>

          <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
            {price}
          </p>
        </div>

        {/* Details Button */}
        <Link
          href={`/services/${slug}`}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        >
          View Details
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>

      </div>
    </article>
  );
}
