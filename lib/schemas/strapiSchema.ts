import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { z } from "zod";

export const strapiImageSchema = z.object({
  id: z.number().int().nonnegative(),
  url: z.string().min(1),
  alternativeText: z.string().nullable(),
});

export const serviceSchema = z.object({
  id: z.number().int().nonnegative(),
  documentId: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  price: z.string(),
  slug: z.string().min(1),
  image: z.preprocess(
    (value) => (value == null ? [] : value),
    z.array(strapiImageSchema),
  ),
});

export const blogPostSchema = z.object({
  id: z.number().int().nonnegative(),
  documentId: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  subTitle: z.string(),
  content: z.array(z.unknown()).transform((value) => value as BlocksContent),
  author: z.string(),
  featured: z.boolean(),
  publishedAt: z.string().nullable(),
  coverImage: z.union([strapiImageSchema, z.null()]).optional().default(null),
});

export const teamMemberSchema = z.object({
  id: z.number().int().nonnegative(),
  documentId: z.string().min(1),
  slug: z.string().min(1).optional(),
  name: z.string().min(1),
  designation: z.string(),
  bio: z.string(),
  photo: z.union([strapiImageSchema, z.null()]).optional().default(null),
});
