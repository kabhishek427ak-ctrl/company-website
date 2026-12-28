export const SITE = {
  name: "Company Website",
  title: "Company Website | Digital Solutions",
  description:
    "We build modern digital experiences with web development, mobile applications, UI/UX design, and digital marketing solutions.",
  locale: "en_IN",
} as const;

export const ROUTES = {
  home: "/",
  about: "/about",
  team: "/team",
  services: "/services",
  blog: "/blog",
  contact: "/contact",
  blogPost: (slug: string) => `/blog/${slug}`,
  service: (slug: string) => `/services/${slug}`,
  teamMember: (id: string) => `/team/${id}`,
} as const;

export const API_ROUTES = {
  blogs: "/api/blogs",
  contact: "/api/contact",
} as const;

export const NAV_LINKS = [
  { name: "Home", href: ROUTES.home },
  { name: "About", href: ROUTES.about },
  { name: "Team", href: ROUTES.team },
  { name: "Services", href: ROUTES.services },
  { name: "Blog", href: ROUTES.blog },
] as const;

export const STRAPI_CACHE = {
  stale: 60,
  revalidate: 60,
  expire: 3600,
} as const;

export const EMPTY_CONTENT_SLUG = "__empty__";
export const BLOG_REFRESH_INTERVAL = 60_000;
export const STRAPI_TIMEOUT_MS = 10_000;

export const HOME_HIGHLIGHTS = [
  {
    icon: "laptop",
    title: "Web Development",
    description: "Fast, scalable and modern websites for your business.",
  },
  {
    icon: "palette",
    title: "UI/UX Design",
    description: "Beautiful and intuitive experiences your users will love.",
  },
  {
    icon: "chart",
    title: "Digital Marketing",
    description: "Smart digital strategies to grow your business.",
  },
] as const;
