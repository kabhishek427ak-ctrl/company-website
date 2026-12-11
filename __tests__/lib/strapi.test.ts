import { cacheLife } from "next/cache";

jest.mock("next/cache", () => ({
  cacheLife: jest.fn(),
}));

import {
  getServices,
  getServiceBySlug,
  getStrapiMediaUrl,
  getBlogs,
  getBlogBySlug,
  getFeaturedBlogs,
  getTeamMembers,
  getTeamMemberById,
} from "@/lib/strapi";

// Mock fetch so tests never call the real Strapi server.
const mockFetch = jest.fn() as jest.MockedFunction<typeof fetch>;

function mockResponse(data: unknown, ok = true): Response {
  return {
    ok,
    json: async () => data,
  } as Response;
}

describe("Strapi API helpers", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = mockFetch;
  });

  // ----------------------------------
  // getServices()
  // ----------------------------------

  describe("getServices", () => {
    it("should return the list of services", async () => {
      const services = [
        { id: 1, title: "Web Development", slug: "web-development" },
        { id: 2, title: "UI/UX Design", slug: "ui-ux-design" },
      ];

      mockFetch.mockResolvedValueOnce(mockResponse({ data: services }));

      const result = await getServices();

      expect(result).toEqual(services);
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:1337/api/services?populate=image",
        { next: { revalidate: 60 } },
      );
    });

    it("should throw an error when the API request fails", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, false));

      await expect(getServices()).rejects.toThrow("Failed to fetch services");
    });
  });

  // ----------------------------------
  // getServiceBySlug()
  // ----------------------------------

  describe("getServiceBySlug", () => {
    it("should return a service matching the slug", async () => {
      const service = {
        id: 1,
        title: "Web Development",
        slug: "web-development",
      };

      mockFetch.mockResolvedValueOnce(mockResponse({ data: [service] }));

      const result = await getServiceBySlug("web-development");

      expect(result).toEqual(service);
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:1337/api/services?filters[slug][$eq]=web-development&populate=image",
        { next: { revalidate: 60 } },
      );
    });

    it("should return null when the service does not exist", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      const result = await getServiceBySlug("unknown-service");

      expect(result).toBeNull();
    });

    it("should encode special characters in the slug", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      await getServiceBySlug("web development");

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("web%20development"),
        expect.any(Object),
      );
    });

    it("should throw an error when the API request fails", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, false));

      await expect(getServiceBySlug("web-development")).rejects.toThrow(
        "Failed to fetch service",
      );
    });
  });

  // ----------------------------------
  // getStrapiMediaUrl()
  // ----------------------------------

  describe("getStrapiMediaUrl", () => {
    it("should return undefined when the URL is undefined", () => {
      expect(getStrapiMediaUrl()).toBeUndefined();
    });

    it("should return undefined when the URL is null", () => {
      expect(getStrapiMediaUrl(null)).toBeUndefined();
    });

    it("should return undefined when the URL is empty", () => {
      expect(getStrapiMediaUrl("")).toBeUndefined();
    });

    it("should return an absolute URL unchanged", () => {
      const url = "https://res.cloudinary.com/demo/image.jpg";

      expect(getStrapiMediaUrl(url)).toBe(url);
    });

    it("should prepend the Strapi URL to a relative URL", () => {
      const result = getStrapiMediaUrl("/uploads/team.jpg");

      expect(result).toBe("http://localhost:1337/uploads/team.jpg");
    });
  });

  // ----------------------------------
  // getBlogs()
  // ----------------------------------

  describe("getBlogs", () => {
    it("should return the list of blogs", async () => {
      const blogs = [
        { id: 1, title: "Next.js Basics", slug: "nextjs-basics" },
        { id: 2, title: "Learning Strapi", slug: "learning-strapi" },
      ];

      mockFetch.mockResolvedValueOnce(mockResponse({ data: blogs }));

      const result = await getBlogs();

      expect(result).toEqual(blogs);
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:1337/api/blogs?populate=coverImage&sort=publishedAt:desc",
      );
    });

    it("should throw an error when the API request fails", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, false));

      await expect(getBlogs()).rejects.toThrow("Failed to fetch blogs");
    });

    it("should use the configured Next.js cache lifetime", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      await getBlogs();

      expect(cacheLife).toHaveBeenCalledWith({
        stale: 60,
        revalidate: 60,
        expire: 3600,
      });
    });
  });

  // ----------------------------------
  // getBlogBySlug()
  // ----------------------------------

  describe("getBlogBySlug", () => {
    it("should return a blog matching the slug", async () => {
      const blog = {
        id: 1,
        title: "Next.js Basics",
        slug: "nextjs-basics",
      };

      mockFetch.mockResolvedValueOnce(mockResponse({ data: [blog] }));

      const result = await getBlogBySlug("nextjs-basics");

      expect(result).toEqual(blog);
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:1337/api/blogs?filters[slug][$eq]=nextjs-basics&populate=coverImage",
      );
    });

    it("should return null when the blog does not exist", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      const result = await getBlogBySlug("unknown-blog");

      expect(result).toBeNull();
    });

    it("should throw an error when the API request fails", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, false));

      await expect(getBlogBySlug("nextjs-basics")).rejects.toThrow(
        "Failed to fetch blog",
      );
    });
  });

  // ----------------------------------
  // getFeaturedBlogs()
  // ----------------------------------

  describe("getFeaturedBlogs", () => {
    it("should return featured blogs", async () => {
      const blogs = [{ id: 1, title: "Featured Blog", featured: true }];

      mockFetch.mockResolvedValueOnce(mockResponse({ data: blogs }));

      const result = await getFeaturedBlogs();

      expect(result).toEqual(blogs);
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:1337/api/blogs?filters[featured][$eq]=true&populate=coverImage&sort=publishedAt:desc&pagination[pageSize]=3",
        { next: { revalidate: 60 } },
      );
    });

    it("should throw an error when the API request fails", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, false));

      await expect(getFeaturedBlogs()).rejects.toThrow(
        "Failed to fetch featured blogs",
      );
    });
  });

  // ----------------------------------
  // getTeamMembers()
  // ----------------------------------

  describe("getTeamMembers", () => {
    it("should return the list of team members", async () => {
      const members = [
        { id: 1, name: "Alex", designation: "Developer" },
        { id: 2, name: "Sam", designation: "Designer" },
      ];

      mockFetch.mockResolvedValueOnce(mockResponse({ data: members }));

      const result = await getTeamMembers();

      expect(result).toEqual(members);
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:1337/api/team-members?populate=photo&sort=name:asc",
      );
    });

    it("should throw an error when the API request fails", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, false));

      await expect(getTeamMembers()).rejects.toThrow(
        "Failed to fetch team members",
      );
    });

    it("should use the configured Next.js cache lifetime", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      await getTeamMembers();

      expect(cacheLife).toHaveBeenCalledWith({
        stale: 60,
        revalidate: 60,
        expire: 3600,
      });
    });
  });

  // ----------------------------------
  // getTeamMemberById()
  // ----------------------------------

  describe("getTeamMemberById", () => {
    it("should return a team member matching the document ID", async () => {
      const member = {
        id: 1,
        documentId: "member-123",
        name: "Alex",
      };

      mockFetch.mockResolvedValueOnce(mockResponse({ data: [member] }));

      const result = await getTeamMemberById("member-123");

      expect(result).toEqual(member);
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:1337/api/team-members?filters[documentId][$eq]=member-123&populate=photo",
      );
    });

    it("should return null when the team member does not exist", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      const result = await getTeamMemberById("unknown-id");

      expect(result).toBeNull();
    });

    it("should encode special characters in the document ID", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      await getTeamMemberById("member 123");

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("member%20123"),
      );
    });

    it("should throw an error when the API request fails", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, false));

      await expect(getTeamMemberById("member-123")).rejects.toThrow(
        "Failed to fetch team member",
      );
    });
  });
});
