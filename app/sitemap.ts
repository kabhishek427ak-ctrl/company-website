import type { MetadataRoute } from "next";

import { ROUTES } from "@/lib/constants";
import { getBlogs } from "@/lib/services/blogs";
import { getServices } from "@/lib/services/services";
import { getTeamMembers } from "@/lib/services/team";
import { slugify } from "@/lib/utils/slugify";

const siteUrl = process.env.NEXT_SITE_URL || "http://localhost:3000";

function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blogs, services, members] = await Promise.all([
    getBlogs(),
    getServices(),
    getTeamMembers(),
  ]);

  return [
    ...[
      ROUTES.home,
      ROUTES.about,
      ROUTES.team,
      ROUTES.services,
      ROUTES.blog,
      ROUTES.contact,
    ].map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === ROUTES.home ? 1 : 0.7,
    })),
    ...blogs.map((blog) => ({
      url: absoluteUrl(ROUTES.blogPost(encodeURIComponent(blog.slug))),
      lastModified: blog.publishedAt ? new Date(blog.publishedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...services.map((service) => ({
      url: absoluteUrl(ROUTES.service(encodeURIComponent(service.slug))),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...members.map((member) => ({
      url: absoluteUrl(
        ROUTES.teamMember(
          encodeURIComponent(member.slug || slugify(member.name)),
        ),
      ),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
