import { cacheLife } from "next/cache";

import { STRAPI_CACHE } from "@/lib/constants";
import { teamMemberSchema } from "@/lib/schemas/strapiSchema";
import { fetchAllStrapiPages, fetchStrapi } from "@/lib/strapi/client";
import { withStrapiBuildFallback } from "@/lib/strapi/buildFallback";
import type { TeamMember } from "@/lib/types";
import { slugify } from "@/lib/utils/slugify";

export async function getTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  return withStrapiBuildFallback(
    () =>
      fetchAllStrapiPages(
        "/api/team-members?populate=photo&sort=name:asc",
        teamMemberSchema,
      ),
    [],
  );
}

export async function getTeamMemberById(
  documentId: string,
): Promise<TeamMember | null> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  const path =
    `/api/team-members?filters[documentId][$eq]=${encodeURIComponent(documentId)}` +
    "&populate=photo";
  const data = await withStrapiBuildFallback(
    () => fetchStrapi(path, teamMemberSchema.array()),
    [],
  );

  return data[0] ?? null;
}

export async function getTeamMemberBySlug(
  slug: string,
): Promise<TeamMember | null> {
  "use cache";
  cacheLife(STRAPI_CACHE);

  const members = await getTeamMembers();

  return (
    members.find(
      (member) =>
        member.slug === slug ||
        slugify(member.name) === slug ||
        member.documentId === slug,
    ) ?? null
  );
}
