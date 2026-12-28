import type { Metadata } from "next";

import ServiceCard from "@/components/ServiceCard";
import Badge from "@/components/ui/Badge";
import PageShell from "@/components/ui/PageShell";
import { ROUTES } from "@/lib/constants";
import { getServices } from "@/lib/services/services";
import { getStrapiMediaUrl } from "@/lib/services/media";
import type { Service } from "@/lib/types";

export function generateMetadata(): Metadata {
  return {
    title: "Services",
    description:
      "Explore digital solutions designed to help your business grow.",
    alternates: { canonical: ROUTES.services },
  };
}

export default async function ServicesPage() {
  const services: Service[] = await getServices();

  return (
    <PageShell className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center">
          <Badge size="xs">What We Offer</Badge>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Our Services
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-foreground-secondary">
            Explore our solutions designed to help your business grow and
            succeed in the digital world.
          </p>
        </header>

        {services.length === 0 ? (
          <p className="py-12 text-center text-foreground-muted">
            No services are currently available. Please check back later.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                price={service.price}
                slug={service.slug}
                image={
                  service.image?.length
                    ? getStrapiMediaUrl(service.image[0].url)
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
