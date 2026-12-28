/**
 * @jest-environment node
 */

import { GET } from "@/app/api/blogs/route";
import { getBlogs } from "@/lib/services/blogs";
import { getStrapiMediaUrl } from "@/lib/services/media";

jest.mock("@/lib/services/blogs", () => ({
  getBlogs: jest.fn(),
}));

jest.mock("@/lib/services/media", () => ({
  getStrapiMediaUrl: jest.fn(),
}));

describe("GET /api/blogs", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("returns blogs successfully", async () => {
    const mockBlogs = [
      {
        id: 1,
        documentId: "blog-1",
        title: "Next.js Tutorial",
        slug: "nextjs-tutorial",
        author: "John",
        coverImage: {
          url: "/uploads/nextjs.jpg",
        },
      },
    ];

    (getBlogs as jest.Mock).mockResolvedValue(mockBlogs);
    (getStrapiMediaUrl as jest.Mock).mockReturnValue(
      "https://example.com/uploads/nextjs.jpg",
    );

    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(200);
    expect(result.data).toHaveLength(1);
    expect(result.data[0].title).toBe("Next.js Tutorial");
  });

  test("converts cover image URL using getStrapiMediaUrl", async () => {
    const mockBlogs = [
      {
        id: 1,
        title: "Next.js Tutorial",
        coverImage: {
          url: "/uploads/nextjs.jpg",
        },
      },
    ];

    (getBlogs as jest.Mock).mockResolvedValue(mockBlogs);
    (getStrapiMediaUrl as jest.Mock).mockReturnValue(
      "https://example.com/uploads/nextjs.jpg",
    );

    const response = await GET();
    const result = await response.json();

    expect(getStrapiMediaUrl).toHaveBeenCalledWith("/uploads/nextjs.jpg");

    expect(result.data[0].coverImage.url).toBe(
      "https://example.com/uploads/nextjs.jpg",
    );
  });

  test("preserves original image URL when media URL helper returns undefined", async () => {
    const mockBlogs = [
      {
        id: 1,
        title: "Next.js Tutorial",
        coverImage: {
          url: "/uploads/nextjs.jpg",
        },
      },
    ];

    (getBlogs as jest.Mock).mockResolvedValue(mockBlogs);
    (getStrapiMediaUrl as jest.Mock).mockReturnValue(undefined);

    const response = await GET();
    const result = await response.json();

    expect(result.data[0].coverImage.url).toBe("/uploads/nextjs.jpg");
  });

  test("returns null coverImage when a blog has no cover image", async () => {
    const mockBlogs = [
      {
        id: 1,
        title: "Next.js Tutorial",
        coverImage: null,
      },
    ];

    (getBlogs as jest.Mock).mockResolvedValue(mockBlogs);

    const response = await GET();
    const result = await response.json();

    expect(result.data[0].coverImage).toBeNull();
    expect(getStrapiMediaUrl).not.toHaveBeenCalled();
  });

  test("returns an empty array when no blogs are available", async () => {
    (getBlogs as jest.Mock).mockResolvedValue([]);

    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(200);
    expect(result.data).toEqual([]);
  });

  test("returns status 500 when fetching blogs fails", async () => {
    const mockError = new Error("Strapi connection failed");

    (getBlogs as jest.Mock).mockRejectedValue(mockError);

    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(500);
    expect(result).toEqual({
      message: "Unable to fetch blogs",
    });

    expect(consoleErrorSpy).toHaveBeenCalledWith("Blog API Error:", mockError);

    consoleErrorSpy.mockRestore();
  });

  test("returns status 503 when the CMS is unavailable", async () => {
    const cmsError = new Error("CMS timeout");
    cmsError.name = "StrapiUnavailableError";
    (getBlogs as jest.Mock).mockRejectedValue(cmsError);

    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(503);
    expect(result).toEqual({
      message: "The blog service is temporarily unavailable.",
    });
  });

  test("returns status 502 when the CMS returns an upstream error", async () => {
    const cmsError = new Error("Strapi returned HTTP 502");
    cmsError.name = "StrapiUpstreamError";
    (getBlogs as jest.Mock).mockRejectedValue(cmsError);

    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(502);
    expect(result).toEqual({
      message: "Unable to fetch blogs from the CMS.",
    });
  });
});
