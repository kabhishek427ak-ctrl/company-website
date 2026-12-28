import { render, screen } from "@testing-library/react";
import FeaturedBlogs from "@/components/FeaturedBlogs";

import { getFeaturedBlogs } from "@/lib/services/blogs";
import { getStrapiMediaUrl } from "@/lib/services/media";

jest.mock("@/lib/services/blogs", () => ({
  getFeaturedBlogs: jest.fn(),
}));

jest.mock("@/lib/services/media", () => ({
  getStrapiMediaUrl: jest.fn(),
}));

jest.mock("@/components/BlogCard", () => {
  return function MockBlogCard({
    title,
    slug,
  }: {
    title: string;
    slug: string;
  }) {
    return (
      <article>
        <h3>{title}</h3>
        <a href={`/blog/${slug}`}>Read More</a>
      </article>
    );
  };
});

const mockGetFeaturedBlogs = getFeaturedBlogs as jest.MockedFunction<
  typeof getFeaturedBlogs
>;

const mockGetStrapiMediaUrl = getStrapiMediaUrl as jest.MockedFunction<
  typeof getStrapiMediaUrl
>;

describe("FeaturedBlogs Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should display featured blog articles", async () => {
    mockGetFeaturedBlogs.mockResolvedValueOnce([
      {
        id: 1,
        documentId: "blog-1",
        title: "Learning Next.js",
        slug: "learning-nextjs",
        subTitle: "A beginner's guide",
        author: "Admin",
        featured: true,
        publishedAt: "2026-12-01",
        content: [],
        coverImage: {
          id: 1,
          url: "/uploads/blog.jpg",
          alternativeText: "Blog image",
        },
      },
    ]);

    mockGetStrapiMediaUrl.mockReturnValue("https://example.com/blog.jpg");

    // Resolve the async Server Component before rendering.
    const component = await FeaturedBlogs();

    render(component);

    expect(
      screen.getByRole("heading", {
        name: "Latest Articles",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("Learning Next.js")).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "View All",
      }),
    ).toHaveAttribute("href", "/blog");

    expect(mockGetFeaturedBlogs).toHaveBeenCalledTimes(1);

    expect(mockGetStrapiMediaUrl).toHaveBeenCalledWith("/uploads/blog.jpg");
  });

  it("should display empty state when there are no featured blogs", async () => {
    mockGetFeaturedBlogs.mockResolvedValueOnce([]);

    const component = await FeaturedBlogs();

    render(component);

    expect(
      screen.getByText("No featured articles available."),
    ).toBeInTheDocument();
  });

  it("should throw an error when fetching featured blogs fails", async () => {
    mockGetFeaturedBlogs.mockRejectedValueOnce(
      new Error("Failed to fetch featured blogs"),
    );

    await expect(FeaturedBlogs()).rejects.toThrow(
      "Failed to fetch featured blogs",
    );
  });
});
