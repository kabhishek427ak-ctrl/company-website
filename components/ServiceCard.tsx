import Link from "next/link";
import Image from "next/image";

import Icon from "@/components/ui/Icon";
import { ROUTES } from "@/lib/constants";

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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-xl">
      {/* Service Image */}
      <div className="relative h-56 w-full overflow-hidden bg-surface-muted">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Icon
              name="sparkles"
              className="h-12 w-12 text-primary"
              label="Service placeholder"
            />
          </div>
        )}

        <div className="absolute left-4 top-4 rounded-full border border-border bg-surface/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
          Our Services
        </div>
      </div>

      {/* Service Content */}
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {title}
        </h2>

        <p className="mt-3 flex-1 text-sm leading-7 text-foreground-secondary">
          {description}
        </p>

        {/* Pricing */}
        <div className="mt-6 border-t border-border pt-5">
          <p className="text-xs font-medium uppercase tracking-wider text-foreground-muted">
            Pricing
          </p>

          <p className="mt-1 text-lg font-bold text-foreground">{price}</p>
        </div>

        {/* Details Button */}
        <Link
          href={ROUTES.service(slug)}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface"
        >
          View Details
          <Icon
            name="arrow-right"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
