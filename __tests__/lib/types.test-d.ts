import type { StrapiImage, Service, BlogPost, TeamMember } from "@/lib/types";

// Valid StrapiImage
const validImage: StrapiImage = {
  id: 1,
  url: "/uploads/image.png",
  alternativeText: "Company image",
};

// Valid Service
const validService: Service = {
  id: 1,
  documentId: "service-1",
  title: "Web Development",
  description: "Website development services",
  price: "Starting at ₹15,000",
  slug: "web-development",
  image: [validImage],
};

// Valid BlogPost
const validBlog: BlogPost = {
  id: 1,
  documentId: "blog-1",
  title: "Next.js Guide",
  slug: "nextjs-guide",
  subTitle: "Learning Next.js",
  content: [],
  author: "Admin",
  featured: true,
  publishedAt: null,
  coverImage: validImage,
};

// Valid TeamMember
const validMember: TeamMember = {
  id: 1,
  documentId: "member-1",
  name: "John",
  designation: "Developer",
  bio: "Frontend developer",
  photo: null,
};

// Invalid values should produce TypeScript errors.

const invalidImage: StrapiImage = {
  // @ts-expect-error id must be a number
  id: "1",
  url: "/uploads/image.png",
  alternativeText: null,
};

const invalidBlog: BlogPost = {
  id: 1,
  documentId: "blog-2",
  title: "Test",
  slug: "test",
  subTitle: "Test subtitle",
  content: [],
  author: "Admin",
  // @ts-expect-error featured must be a boolean
  featured: "yes",
  publishedAt: null,
};

// @ts-expect-error name is required
const invalidMember: TeamMember = {
  id: 2,
  documentId: "member-2",
  designation: "Designer",
  bio: "UI designer",
};

// Prevent unused-variable warnings
void [
  validImage,
  validService,
  validBlog,
  validMember,
  invalidImage,
  invalidBlog,
  invalidMember,
];
