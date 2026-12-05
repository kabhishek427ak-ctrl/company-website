import type { Service, BlogPost, TeamMember } from "./types";
const STRAPI_URL = process.env.STRAPI_URL;
import { cacheLife } from "next/cache";

export async function getServices() {
  const response = await fetch(`${STRAPI_URL}/api/services?populate=image`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch services");
  }

  const data = await response.json();

  return data.data;
}

export async function getServiceBySlug(
  slug: string
): Promise<Service | null> {
  const response = await fetch(
    `${STRAPI_URL}/api/services?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=image`,
    {
      next: {
        revalidate: 60,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch service");
  }

  const data = await response.json();

  return data.data.length > 0 ? data.data[0] : null;
}

export function getStrapiMediaUrl(
  url?: string | null
): string | undefined {
  if (!url) return undefined;

  if (url.startsWith("http")) {
    return url;
  }

  return `${STRAPI_URL}${url}`;
}

export async function getBlogs(): Promise<BlogPost[]> {
  "use cache";

  cacheLife({
    stale: 60,
    revalidate: 60,
    expire: 3600,
  });

  const response = await fetch(
    `${STRAPI_URL}/api/blogs?populate=coverImage&sort=publishedAt:desc`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
  }

  const data = await response.json();

  return data.data;
}

export async function getBlogBySlug(
  slug: string
): Promise<BlogPost | null> {

  "use cache";

  cacheLife({
    stale: 60,
    revalidate: 60,
    expire: 3600,
  });

  const response = await fetch(
    `${STRAPI_URL}/api/blogs?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=coverImage`,
    );

  if (!response.ok) {
    throw new Error("Failed to fetch blog");
  }

  const data = await response.json();

  return data.data.length > 0 ? data.data[0] : null;
}

export async function getFeaturedBlogs(): Promise<BlogPost[]> {
  const response = await fetch(
    `${STRAPI_URL}/api/blogs?filters[featured][$eq]=true&populate=coverImage&sort=publishedAt:desc&pagination[pageSize]=3`,
    {
      next: {
        revalidate: 60,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch featured blogs");
  }

  const data = await response.json();

  return data.data;
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });

  const response = await fetch(
    `${STRAPI_URL}/api/team-members?populate=photo&sort=name:asc`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch team members");
  }

  const result = await response.json();

  return result.data;
}

export async function getTeamMemberById(
  documentId: string
): Promise<TeamMember | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });

  const response = await fetch(
    `${STRAPI_URL}/api/team-members?filters[documentId][$eq]=${encodeURIComponent(documentId)}&populate=photo`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch team member");
  }

  const result = await response.json();

  return result.data?.[0] ?? null;
}