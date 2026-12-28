import type { Service, BlogPost, TeamMember } from "@/lib/types";

jest.mock("next/cache", () => ({
  cacheLife: jest.fn(),
}));

const mockFetch = jest.fn();

global.fetch = mockFetch;

const STRAPI_URL = "http://localhost:1337";

function mockResponse(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: jest.fn().mockResolvedValue(data),
  };
}

function paginatedResponse<T>(
  data: T[],
  page: number,
  pageCount: number,
  total: number,
) {
  return {
    data,
    meta: {
      pagination: {
        page,
        pageSize: 100,
        pageCount,
        total,
      },
    },
  };
}

const service = {
  id: 1,
  documentId: "service-1",
  title: "Web Development",
  slug: "web-development",
  description: "Website development services",
  price: "Starting at ₹15,000",
  image: [],
} as Service;

const blog = {
  id: 1,
  documentId: "blog-1",
  title: "Introduction to Web Development",
  slug: "introduction-to-web-development",
  subTitle: "A practical introduction to modern web development.",
  content: [],
  author: "John Doe",
  featured: true,
  publishedAt: "2026-12-01T00:00:00.000Z",
  coverImage: null,
} as unknown as BlogPost;

const teamMember = {
  id: 1,
  documentId: "member-1",
  name: "John Doe",
  designation: "Developer",
  bio: "Experienced developer.",
  photo: null,
} as TeamMember;

async function loadStrapiModule(options?: {
  url?: string;
  productionBuild?: boolean;
}) {
  jest.resetModules();

  process.env.STRAPI_URL =
    options?.url === undefined ? STRAPI_URL : options.url;

  if (options?.productionBuild) {
    process.env.NEXT_PHASE = "phase-production-build";
  } else {
    delete process.env.NEXT_PHASE;
  }

  return import("@/lib/strapi");
}

describe("lib/strapi", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockFetch.mockReset();
  });

  afterAll(() => {
    delete process.env.NEXT_PHASE;
  });

  describe("getServices", () => {
    it("should fetch services with image population and pagination", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse(paginatedResponse([service], 1, 1, 1)),
      );

      const { getServices } = await loadStrapiModule();

      const result = await getServices();

      expect(result).toEqual([service]);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining(
          "/api/services?populate=image&pagination[page]=1&pagination[pageSize]=100",
        ),
        expect.objectContaining({ signal: expect.anything() }),
      );
    });

    it("should fetch all service pages", async () => {
      const firstPage = Array.from({ length: 100 }, (_, index) => ({
        ...service,
        id: index + 1,
      }));

      const secondPage = [
        {
          ...service,
          id: 101,
        },
      ];

      mockFetch
        .mockResolvedValueOnce(
          mockResponse(paginatedResponse(firstPage, 1, 2, 101)),
        )
        .mockResolvedValueOnce(
          mockResponse(paginatedResponse(secondPage, 2, 2, 101)),
        );

      const { getServices } = await loadStrapiModule();

      const result = await getServices();

      expect(result).toHaveLength(101);
      expect(result[0].id).toBe(1);
      expect(result[100].id).toBe(101);
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });
  });

  describe("getServiceBySlug", () => {
    it("should fetch a service by slug", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse({
          data: [service],
        }),
      );

      const { getServiceBySlug } = await loadStrapiModule();

      const result = await getServiceBySlug("web-development");

      expect(result).toEqual(service);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("filters[slug][$eq]=web-development"),
        expect.objectContaining({ signal: expect.anything() }),
      );
    });

    it("should return null when the service does not exist", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse({
          data: [],
        }),
      );

      const { getServiceBySlug } = await loadStrapiModule();

      await expect(getServiceBySlug("unknown-service")).resolves.toBeNull();
    });

    it("should encode special characters in the slug", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      const { getServiceBySlug } = await loadStrapiModule();

      await getServiceBySlug("web development");

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("web%20development"),
        expect.objectContaining({ signal: expect.anything() }),
      );
    });
  });

  describe("getBlogs", () => {
    it("should fetch blogs with cover image population and sorting", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse(paginatedResponse([blog], 1, 1, 1)),
      );

      const { getBlogs } = await loadStrapiModule();

      const result = await getBlogs();

      expect(result).toEqual([blog]);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining(
          "/api/blogs?populate=coverImage&sort=publishedAt:desc",
        ),
        expect.objectContaining({ signal: expect.anything() }),
      );
    });

    it("should fetch blogs from multiple pages", async () => {
      mockFetch
        .mockResolvedValueOnce(mockResponse(paginatedResponse([blog], 1, 2, 2)))
        .mockResolvedValueOnce(
          mockResponse(paginatedResponse([{ ...blog, id: 2 }], 2, 2, 2)),
        );

      const { getBlogs } = await loadStrapiModule();

      const result = await getBlogs();

      expect(result).toHaveLength(2);
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });
  });

  describe("getBlogBySlug", () => {
    it("should return the matching blog", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [blog] }));

      const { getBlogBySlug } = await loadStrapiModule();

      await expect(
        getBlogBySlug("introduction-to-web-development"),
      ).resolves.toEqual(blog);
    });

    it("should return null when no blog matches", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      const { getBlogBySlug } = await loadStrapiModule();

      await expect(getBlogBySlug("missing-blog")).resolves.toBeNull();
    });
  });

  describe("getFeaturedBlogs", () => {
    it("should fetch only three featured blogs", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse({
          data: [blog],
        }),
      );

      const { getFeaturedBlogs } = await loadStrapiModule();

      const result = await getFeaturedBlogs();

      expect(result).toEqual([blog]);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("filters[featured][$eq]=true"),
        expect.objectContaining({ signal: expect.anything() }),
      );

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("pagination[pageSize]=3"),
        expect.objectContaining({ signal: expect.anything() }),
      );
    });
  });

  describe("getTeamMembers", () => {
    it("should fetch team members with photo population and sorting", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse(paginatedResponse([teamMember], 1, 1, 1)),
      );

      const { getTeamMembers } = await loadStrapiModule();

      const result = await getTeamMembers();

      expect(result).toEqual([teamMember]);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining(
          "/api/team-members?populate=photo&sort=name:asc",
        ),
        expect.objectContaining({ signal: expect.anything() }),
      );
    });
  });

  describe("getTeamMemberById", () => {
    it("should return a team member by document ID", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse({
          data: [teamMember],
        }),
      );

      const { getTeamMemberById } = await loadStrapiModule();

      await expect(getTeamMemberById("member-1")).resolves.toEqual(teamMember);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("filters[documentId][$eq]=member-1"),
        expect.objectContaining({ signal: expect.anything() }),
      );
    });

    it("should return null when the team member is not found", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ data: [] }));

      const { getTeamMemberById } = await loadStrapiModule();

      await expect(getTeamMemberById("missing-member")).resolves.toBeNull();
    });
  });

  describe("getTeamMemberBySlug", () => {
    it("finds a member by slugified name", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse(paginatedResponse([teamMember], 1, 1, 1)),
      );

      const { getTeamMemberBySlug } = await loadStrapiModule();

      await expect(getTeamMemberBySlug("john-doe")).resolves.toEqual(
        teamMember,
      );
    });

    it("finds a member by document ID", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse(paginatedResponse([teamMember], 1, 1, 1)),
      );

      const { getTeamMemberBySlug } = await loadStrapiModule();

      await expect(getTeamMemberBySlug("member-1")).resolves.toEqual(
        teamMember,
      );
    });

    it("returns null when no member matches", async () => {
      mockFetch.mockResolvedValueOnce(
        mockResponse(paginatedResponse([teamMember], 1, 1, 1)),
      );

      const { getTeamMemberBySlug } = await loadStrapiModule();

      await expect(getTeamMemberBySlug("missing-member")).resolves.toBeNull();
    });
  });

  describe("getStrapiMediaUrl", () => {
    it("should return undefined for an undefined URL", async () => {
      const { getStrapiMediaUrl } = await loadStrapiModule();

      expect(getStrapiMediaUrl()).toBeUndefined();
    });

    it("should return undefined for a null URL", async () => {
      const { getStrapiMediaUrl } = await loadStrapiModule();

      expect(getStrapiMediaUrl(null)).toBeUndefined();
    });

    it("should return an absolute URL unchanged", async () => {
      const { getStrapiMediaUrl } = await loadStrapiModule();

      const url = "https://cdn.example.com/image.png";

      expect(getStrapiMediaUrl(url)).toBe(url);
    });

    it("should prepend the Strapi URL to a relative URL", async () => {
      const { getStrapiMediaUrl } = await loadStrapiModule();

      expect(getStrapiMediaUrl("/uploads/image.png")).toBe(
        `${STRAPI_URL}/uploads/image.png`,
      );
    });

    it("should return undefined for a relative URL without Strapi URL", async () => {
      const { getStrapiMediaUrl } = await loadStrapiModule({
        url: "",
      });

      expect(getStrapiMediaUrl("/uploads/image.png")).toBeUndefined();
    });
  });

  describe("API failures", () => {
    it("should throw when Strapi returns a non-success response", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({}, 500));

      const { getServiceBySlug } = await loadStrapiModule();

      await expect(getServiceBySlug("web-development")).rejects.toThrow(
        "Strapi returned HTTP 500",
      );
    });

    it("should throw when the response does not contain data", async () => {
      mockFetch.mockResolvedValueOnce(mockResponse({ invalid: true }));

      const { getServiceBySlug } = await loadStrapiModule();

      await expect(getServiceBySlug("web-development")).rejects.toThrow(
        "[Strapi] Request failed",
      );
    });

    it("should reject malformed CMS records", async () => {
      const malformedService = Object.fromEntries(
        Object.entries(service).filter(([key]) => key !== "price"),
      );

      mockFetch.mockResolvedValueOnce(
        mockResponse({ data: [malformedService] }),
      );

      const { getServiceBySlug } = await loadStrapiModule();

      await expect(getServiceBySlug("web-development")).rejects.toThrow(
        "[Strapi] Request failed",
      );
    });

    it("should reject an invalid STRAPI_URL before fetching", async () => {
      const { getServices } = await loadStrapiModule({
        url: "not-a-url",
      });

      await expect(getServices()).rejects.toThrow(
        "STRAPI_URL must be a valid HTTP or HTTPS URL.",
      );

      expect(mockFetch).not.toHaveBeenCalled();
    });

    it("should abort a request that exceeds the timeout", async () => {
      jest.useFakeTimers();

      mockFetch.mockImplementationOnce(
        (_url: string, init: RequestInit) =>
          new Promise((_resolve, reject) => {
            init.signal?.addEventListener("abort", () => {
              const error = new Error("Aborted");
              error.name = "AbortError";
              reject(error);
            });
          }),
      );

      const { getServiceBySlug } = await loadStrapiModule();
      const request = getServiceBySlug("web-development");

      jest.advanceTimersByTime(10_000);

      await expect(request).rejects.toThrow("timed out after 10000ms");
      jest.useRealTimers();
    });

    it("should throw when STRAPI_URL is missing outside production build", async () => {
      const { getServices } = await loadStrapiModule({
        url: "",
      });

      await expect(getServices()).rejects.toThrow(
        "STRAPI_URL is not configured.",
      );

      expect(mockFetch).not.toHaveBeenCalled();
    });

    it("should return empty content during the production build when STRAPI_URL is missing", async () => {
      const { getServices } = await loadStrapiModule({
        url: "",
        productionBuild: true,
      });

      await expect(getServices()).resolves.toEqual([]);

      expect(mockFetch).not.toHaveBeenCalled();
    });

    it("should fail instead of returning partial records when a later page fails", async () => {
      mockFetch
        .mockResolvedValueOnce(
          mockResponse(paginatedResponse([service], 1, 2, 2)),
        )
        .mockResolvedValueOnce(mockResponse({}, 500));

      const { getServices } = await loadStrapiModule({
        productionBuild: true,
      });

      await expect(getServices()).rejects.toThrow("Strapi returned HTTP 500");
    });
  });
});
