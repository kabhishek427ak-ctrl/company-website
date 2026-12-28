import { cacheLife } from "next/cache";

import { STRAPI_CACHE } from "@/lib/constants";
import { serviceSchema } from "@/lib/schemas/strapiSchema";
import { fetchAllStrapiPages, fetchStrapi } from "@/lib/strapi/client";
import { withStrapiBuildFallback } from "@/lib/strapi/buildFallback";
import type { Service } from "@/lib/types";

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  return withStrapiBuildFallback(
    () => fetchAllStrapiPages("/api/services?populate=image", serviceSchema),
    [],
  );
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  const path =
    `/api/services?filters[slug][$eq]=${encodeURIComponent(slug)}` +
    "&populate=image";
  const data = await withStrapiBuildFallback(
    () => fetchStrapi(path, serviceSchema.array()),
    [],
  );

  return data[0] ?? null;
}
