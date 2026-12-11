import { render, screen } from "@testing-library/react";
import { Suspense } from "react";

import Page, {
  BlogDetails,
  generateStaticParams,
} from "@/app/blog/[slug]/page";

import { getBlogs, getBlogBySlug, getStrapiMediaUrl } from "@/lib/strapi";

import { notFound } from "next/navigation";

jest.mock("@/lib/strapi", () => ({
  getBlogs: jest.fn(),
  getBlogBySlug: jest.fn(),
  getStrapiMediaUrl: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...props }: React.ComponentProps<"a">) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ComponentProps<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={props.src} alt={props.alt ?? ""} className={props.className} />
  ),
}));

jest.mock("@strapi/blocks-react-renderer", () => ({
  BlocksRenderer: () => (
    <div data-testid="blocks-renderer">Rendered article content</div>
  ),
}));

const mockBlog = {
  id: 1,
  documentId: "blog-001",
  title: "Understanding Next.js",
  slug: "understanding-nextjs",
  subTitle: "A practical guide",
  author: "John Smith",
  content: [],
  publishedAt: "2026-12-10T10:00:00.000Z",
  coverImage: {
    url: "/uploads/nextjs.png",
    alternativeText: "Next.js article cover",
  },
};

describe("Blog Details Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (getBlogs as jest.Mock).mockResolvedValue([
      { slug: "understanding-nextjs" },
      { slug: "react-guide" },
    ]);

    (getBlogBySlug as jest.Mock).mockResolvedValue(mockBlog);

    (getStrapiMediaUrl as jest.Mock).mockImplementation((url?: string) =>
      url ? `https://cms.example.com${url}` : undefined,
    );
  });

  // generateStaticParams tests

  describe("generateStaticParams", () => {
    test("returns blog slugs for static generation", async () => {
      const result = await generateStaticParams();

      expect(result).toEqual([
        { slug: "understanding-nextjs" },
        { slug: "react-guide" },
      ]);
    });

    test("calls getBlogs exactly once", async () => {
      await generateStaticParams();

      expect(getBlogs).toHaveBeenCalledTimes(1);
    });

    test("returns empty array when no blogs exist", async () => {
      (getBlogs as jest.Mock).mockResolvedValue([]);

      const result = await generateStaticParams();

      expect(result).toEqual([]);
    });

    test("propagates errors from getBlogs", async () => {
      (getBlogs as jest.Mock).mockRejectedValue(
        new Error("Strapi unavailable"),
      );

      await expect(generateStaticParams()).rejects.toThrow(
        "Strapi unavailable",
      );
    });
  });

  // Page component tests

  describe("Page", () => {
    test("returns a Suspense boundary", () => {
      const params = Promise.resolve({
        slug: "understanding-nextjs",
      });

      const result = Page({ params });

      expect(result.type).toBe(Suspense);
    });

    test("provides the loading fallback", () => {
      const params = Promise.resolve({
        slug: "understanding-nextjs",
      });

      const result = Page({ params });

      const fallback = result.props.fallback;

      const { container } = render(fallback);

      expect(screen.getByText("Loading article...")).toBeInTheDocument();

      expect(container.querySelector(".animate-pulse")).toBeInTheDocument();
    });

    test("passes params to BlogDetails", () => {
      const params = Promise.resolve({
        slug: "understanding-nextjs",
      });

      const result = Page({ params });

      expect(result.props.children.type).toBe(BlogDetails);
      expect(result.props.children.props.params).toBe(params);
    });
  });

  // BlogDetails tests

  describe("BlogDetails", () => {
    test("fetches blog using the provided slug", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(getBlogBySlug).toHaveBeenCalledWith("understanding-nextjs");
    });

    test("renders the blog title", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(
        screen.getByRole("heading", {
          name: "Understanding Next.js",
        }),
      ).toBeInTheDocument();
    });

    test("renders the author name", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(screen.getByText("By John Smith")).toBeInTheDocument();
    });

    test("renders the formatted published date", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      const expectedDate = new Date(mockBlog.publishedAt).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        },
      );

      expect(screen.getByText(expectedDate)).toBeInTheDocument();
    });

    test("shows Date unavailable when publishedAt is missing", async () => {
      (getBlogBySlug as jest.Mock).mockResolvedValue({
        ...mockBlog,
        publishedAt: null,
      });

      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(screen.getByText("Date unavailable")).toBeInTheDocument();

      expect(screen.getByRole("time")).not.toHaveAttribute("dateTime");
    });

    test("renders the cover image with its alternative text", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(getStrapiMediaUrl).toHaveBeenCalledWith("/uploads/nextjs.png");

      expect(
        screen.getByRole("img", {
          name: "Next.js article cover",
        }),
      ).toHaveAttribute("src", "https://cms.example.com/uploads/nextjs.png");
    });

    test("uses the blog title when image alternative text is missing", async () => {
      (getBlogBySlug as jest.Mock).mockResolvedValue({
        ...mockBlog,
        coverImage: {
          url: "/uploads/nextjs.png",
          alternativeText: null,
        },
      });

      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(
        screen.getByRole("img", {
          name: "Understanding Next.js",
        }),
      ).toBeInTheDocument();
    });

    test("does not render image when image URL is unavailable", async () => {
      (getBlogBySlug as jest.Mock).mockResolvedValue({
        ...mockBlog,
        coverImage: null,
      });

      (getStrapiMediaUrl as jest.Mock).mockReturnValue(undefined);

      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(screen.queryByRole("img")).not.toBeInTheDocument();

      expect(getStrapiMediaUrl).toHaveBeenCalledWith(undefined);
    });

    test("renders Strapi article content", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(screen.getByTestId("blocks-renderer")).toBeInTheDocument();

      expect(screen.getByText("Rendered article content")).toBeInTheDocument();
    });

    test("renders back navigation to blogs", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(
        screen.getByRole("link", {
          name: /Back to Blogs/,
        }),
      ).toHaveAttribute("href", "/blog");
    });

    test("renders bottom navigation to explore more articles", async () => {
      const page = await BlogDetails({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(
        screen.getByRole("link", {
          name: /Explore more articles/,
        }),
      ).toHaveAttribute("href", "/blog");
    });

    test("calls notFound when the blog does not exist", async () => {
      (getBlogBySlug as jest.Mock).mockResolvedValue(null);

      await expect(
        BlogDetails({
          params: Promise.resolve({
            slug: "missing-blog",
          }),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");

      expect(notFound).toHaveBeenCalledTimes(1);
    });

    test("propagates Strapi fetching errors", async () => {
      (getBlogBySlug as jest.Mock).mockRejectedValue(
        new Error("Failed to fetch blog"),
      );

      await expect(
        BlogDetails({
          params: Promise.resolve({
            slug: "understanding-nextjs",
          }),
        }),
      ).rejects.toThrow("Failed to fetch blog");
    });
  });
});
