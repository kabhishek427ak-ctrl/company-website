import { render, screen } from "@testing-library/react";

import Page, {
  BlogDetails,
  generateMetadata,
  generateStaticParams,
} from "@/app/blog/[slug]/page";

import { getBlogs, getBlogBySlug } from "@/lib/services/blogs";
import { getStrapiMediaUrl } from "@/lib/services/media";
import { EMPTY_CONTENT_SLUG } from "@/lib/constants";
import { notFound } from "next/navigation";

jest.mock("@/lib/services/blogs", () => ({
  getBlogs: jest.fn(),
  getBlogBySlug: jest.fn(),
}));

jest.mock("@/lib/services/media", () => ({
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
  documentId: "blog-1",
  title: "Understanding Next.js",
  slug: "understanding-nextjs",
  subTitle: "A guide to Next.js",
  author: "John Smith",
  featured: false,
  content: [],
  publishedAt: "2026-01-15T10:00:00.000Z",
  coverImage: {
    id: 1,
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

    test("returns placeholder slug when no blogs exist", async () => {
      (getBlogs as jest.Mock).mockResolvedValue([]);

      const result = await generateStaticParams();

      expect(result).toEqual([{ slug: EMPTY_CONTENT_SLUG }]);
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

  describe("Page", () => {
    test("fetches the blog using the provided slug", async () => {
      const page = await Page({
        params: Promise.resolve({
          slug: "understanding-nextjs",
        }),
      });

      render(page);

      expect(getBlogBySlug).toHaveBeenCalledWith("understanding-nextjs");
      expect(
        screen.getByRole("heading", {
          name: "Understanding Next.js",
        }),
      ).toBeInTheDocument();
    });

    test("calls notFound for the placeholder slug", async () => {
      await expect(
        Page({
          params: Promise.resolve({
            slug: EMPTY_CONTENT_SLUG,
          }),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");

      expect(notFound).toHaveBeenCalledTimes(1);
      expect(getBlogBySlug).not.toHaveBeenCalled();
    });

    test("calls notFound when the requested blog does not exist", async () => {
      (getBlogBySlug as jest.Mock).mockResolvedValue(null);

      await expect(
        Page({
          params: Promise.resolve({
            slug: "missing-blog",
          }),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");

      expect(getBlogBySlug).toHaveBeenCalledWith("missing-blog");
      expect(notFound).toHaveBeenCalledTimes(1);
    });

    test("propagates Strapi fetching errors", async () => {
      (getBlogBySlug as jest.Mock).mockRejectedValue(
        new Error("Failed to fetch blog"),
      );

      await expect(
        Page({
          params: Promise.resolve({
            slug: "understanding-nextjs",
          }),
        }),
      ).rejects.toThrow("Failed to fetch blog");
    });
  });

  describe("BlogDetails", () => {
    test("renders the blog title", () => {
      render(<BlogDetails blog={mockBlog} />);

      expect(
        screen.getByRole("heading", {
          name: "Understanding Next.js",
        }),
      ).toBeInTheDocument();
    });

    test("renders the author name", () => {
      render(<BlogDetails blog={mockBlog} />);

      expect(screen.getByText("By John Smith")).toBeInTheDocument();
    });

    test("renders the formatted published date", () => {
      render(<BlogDetails blog={mockBlog} />);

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

    test("shows Date unavailable when publishedAt is missing", () => {
      const blog = {
        ...mockBlog,
        coverImage: {
          id: 2,
          url: "/uploads/test.jpg",
          alternativeText: null,
        },
        publishedAt: null,
      };

      render(<BlogDetails blog={blog} />);

      expect(screen.getByText("Date unavailable")).toBeInTheDocument();
      expect(screen.getByRole("time")).not.toHaveAttribute("dateTime");
    });

    test("renders the cover image with its alternative text", () => {
      render(<BlogDetails blog={mockBlog} />);

      expect(getStrapiMediaUrl).toHaveBeenCalledWith("/uploads/nextjs.png");

      expect(
        screen.getByRole("img", {
          name: "Next.js article cover",
        }),
      ).toHaveAttribute("src", "https://cms.example.com/uploads/nextjs.png");
    });

    test("uses the blog title when image alternative text is missing", () => {
      const blog = {
        ...mockBlog,
        coverImage: {
          id: 2,
          url: "/uploads/test.jpg",
          alternativeText: null,
        },
      };

      render(<BlogDetails blog={blog} />);

      expect(
        screen.getByRole("img", {
          name: "Understanding Next.js",
        }),
      ).toBeInTheDocument();
    });

    test("does not render an image when image URL is unavailable", () => {
      const blogWithoutImage = {
        ...mockBlog,
        coverImage: null,
      };

      render(<BlogDetails blog={blogWithoutImage} />);

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(getStrapiMediaUrl).toHaveBeenCalledWith(undefined);
    });

    test("renders Strapi article content", () => {
      render(<BlogDetails blog={mockBlog} />);

      expect(screen.getByTestId("blocks-renderer")).toBeInTheDocument();
      expect(screen.getByText("Rendered article content")).toBeInTheDocument();
    });

    test("renders back navigation to blogs", () => {
      render(<BlogDetails blog={mockBlog} />);

      expect(
        screen.getByRole("link", {
          name: /Back to Blogs/,
        }),
      ).toHaveAttribute("href", "/blog");
    });

    test("renders bottom navigation to explore more articles", () => {
      render(<BlogDetails blog={mockBlog} />);

      expect(
        screen.getByRole("link", {
          name: /Explore more articles/,
        }),
      ).toHaveAttribute("href", "/blog");
    });

    test("renders the article cover image as a priority image", () => {
      render(<BlogDetails blog={mockBlog} />);

      expect(screen.getByRole("img")).toBeInTheDocument();
    });
  });

  describe("generateMetadata", () => {
    test("returns no-index metadata for the empty-content slug", async () => {
      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: EMPTY_CONTENT_SLUG }),
        }),
      ).resolves.toMatchObject({
        title: "Blog Not Found",
        robots: { index: false, follow: false },
      });

      expect(getBlogBySlug).not.toHaveBeenCalled();
    });

    test("returns no-index metadata when the blog does not exist", async () => {
      (getBlogBySlug as jest.Mock).mockResolvedValue(null);

      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: "missing-blog" }),
        }),
      ).resolves.toMatchObject({
        title: "Blog Not Found",
        robots: { index: false, follow: false },
      });
    });

    test("builds article metadata with image and author", async () => {
      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: "understanding-nextjs" }),
        }),
      ).resolves.toMatchObject({
        title: mockBlog.title,
        alternates: { canonical: "/blog/understanding-nextjs" },
        openGraph: {
          type: "article",
          authors: [mockBlog.author],
          images: [
            {
              url: "https://cms.example.com/uploads/nextjs.png",
              alt: "Next.js article cover",
            },
          ],
        },
        twitter: { card: "summary_large_image" },
        robots: { index: true, follow: true },
      });
    });

    test("omits optional metadata for a blog without an image or author", async () => {
      (getBlogBySlug as jest.Mock).mockResolvedValue({
        ...mockBlog,
        author: "",
        coverImage: null,
        publishedAt: "",
      });
      (getStrapiMediaUrl as jest.Mock).mockReturnValue(undefined);

      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: "plain-blog" }),
        }),
      ).resolves.toMatchObject({
        openGraph: {
          authors: undefined,
          images: undefined,
          publishedTime: undefined,
        },
        twitter: { card: "summary", images: undefined },
      });
    });
  });
});
