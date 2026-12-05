import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";

import {
  getServiceBySlug,
  getStrapiMediaUrl,
} from "@/lib/strapi";

type Props = {
  params: Promise<{ slug: string }>;
};

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading service...</p>}>
      <ServiceDetails params={params} />
    </Suspense>
  );
}

async function ServiceDetails({ params }: Props) {
  const { slug } = await params;

  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const imageUrl = getStrapiMediaUrl(
    service.image?.[0]?.url
  );

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={service.title}
          width={1200}
          height={600}
          unoptimized
          className="w-full h-80 object-cover rounded-xl mb-8"
        />
      )}

      <h1 className="text-4xl font-bold mb-4">
        {service.title}
      </h1>

      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
        {service.description}
      </p>

      <p className="text-xl font-semibold">
        Price: {service.price}
      </p>
    </main>
  );
}