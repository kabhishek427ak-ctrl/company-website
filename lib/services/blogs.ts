import { cacheLife } from "next/cache";

import { STRAPI_CACHE } from "@/lib/constants";
import { blogPostSchema } from "@/lib/schemas/strapiSchema";
import { fetchAllStrapiPages, fetchStrapi } from "@/lib/strapi/client";
import { withStrapiBuildFallback } from "@/lib/strapi/buildFallback";
import type { BlogPost } from "@/lib/types";

export async function getBlogs(): Promise<BlogPost[]> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  return withStrapiBuildFallback(
    () =>
      fetchAllStrapiPages(
        "/api/blogs?populate=coverImage&sort=publishedAt:desc",
        blogPostSchema,
      ),
    [],
  );
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  const path =
    `/api/blogs?filters[slug][$eq]=${encodeURIComponent(slug)}` +
    "&populate=coverImage";
  const data = await withStrapiBuildFallback(
    () => fetchStrapi(path, blogPostSchema.array()),
    [],
  );

  return data[0] ?? null;
}

export async function getFeaturedBlogs(): Promise<BlogPost[]> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  const path =
    "/api/blogs?filters[featured][$eq]=true" +
    "&populate=coverImage" +
    "&sort=publishedAt:desc" +
    "&pagination[pageSize]=3";

  return withStrapiBuildFallback(
    () => fetchStrapi(path, blogPostSchema.array()),
    [],
  );
}
