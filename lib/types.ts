import type { BlocksContent } from "@strapi/blocks-react-renderer";

export type StrapiImage = {
  id: number;
  url: string;
  alternativeText: string | null;
};

export type Service = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  price: string;
  slug: string;
  image: StrapiImage[];
};

export type BlogPost = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  subTitle: string;
  content: BlocksContent;
  author: string;
  featured: boolean;
  publishedAt: string | null;
  coverImage?: StrapiImage | null;
};

export type TeamMember = {
  id: number;
  documentId: string;
  slug?: string;
  name: string;
  designation: string;
  bio: string;
  photo?: StrapiImage | null;
};
