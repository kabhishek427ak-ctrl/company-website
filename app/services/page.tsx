import ServiceCard from "@/components/ServiceCard";
import { getServices, getStrapiMediaUrl } from "@/lib/strapi";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-8">
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service: any) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            price={service.price}
            slug={service.slug}
            image={service.image?.length > 0 ? getStrapiMediaUrl(service.image[0].url) : undefined}
          />
        ))}
      </div>
    </main>
  );
}