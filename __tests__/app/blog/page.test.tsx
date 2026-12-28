import { render, screen } from "@testing-library/react";
import Blog, { generateMetadata } from "@/app/blog/page";
import { getBlogs } from "@/lib/services/blogs";
import type { BlogPost } from "@/lib/types";

jest.mock("@/lib/services/blogs", () => ({
  getBlogs: jest.fn(),
}));

jest.mock("@/components/BlogList", () => ({
  __esModule: true,
  default: ({ blogs, query }: { blogs: unknown[]; query: string }) => (
    <div data-testid="blog-list">
      Mock Blog List
      <span data-testid="blog-count">{blogs.length}</span>
      <span data-testid="blog-query">{query}</span>
    </div>
  ),
}));

const mockBlogs = [
  {
    documentId: "1",
    title: "Next.js Development",
    subTitle: "Learn Next.js from basics",
    slug: "nextjs-development",
    author: "John",
    publishedAt: "2026-12-01",
    coverImage: null,
  },
  {
    documentId: "2",
    title: "React Fundamentals",
    subTitle: "Understanding React concepts",
    slug: "react-fundamentals",
    author: "Alex",
    publishedAt: "2026-12-02",
    coverImage: null,
  },
] as unknown as BlogPost[];

const mockGetBlogs = getBlogs as jest.MockedFunction<typeof getBlogs>;

describe("Blog Listing Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetBlogs.mockResolvedValue(mockBlogs);
  });

  test("exports canonical SEO metadata", () => {
    expect(generateMetadata()).toMatchObject({
      title: "Blog",
      alternates: { canonical: "/blog" },
    });
  });

  async function renderBlogPage() {
    const page = await Blog();
    return render(page);
  }

  test("renders the blog page", async () => {
    const { container } = await renderBlogPage();

    expect(container.querySelector("main")).toBeInTheDocument();
  });

  test("renders Our Blog label", async () => {
    await renderBlogPage();

    expect(screen.getByText("Our Blog")).toBeInTheDocument();
  });

  test("renders the main heading", async () => {
    await renderBlogPage();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Insights & Ideas",
      }),
    ).toBeInTheDocument();
  });

  test("renders the blog introduction", async () => {
    await renderBlogPage();

    expect(
      screen.getByText(
        /Explore our latest articles, industry insights, tutorials, and ideas/,
      ),
    ).toBeInTheDocument();
  });

  test("renders Latest Articles heading", async () => {
    await renderBlogPage();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Latest Articles",
      }),
    ).toBeInTheDocument();
  });

  test("renders the latest articles description", async () => {
    await renderBlogPage();

    expect(
      screen.getByText("Discover our latest thoughts and updates."),
    ).toBeInTheDocument();
  });

  test("renders the server blog list with initial blogs", async () => {
    await renderBlogPage();

    expect(screen.getByTestId("blog-list")).toBeInTheDocument();
    expect(screen.getByTestId("blog-count")).toHaveTextContent("2");
  });

  test("passes the search query to the server blog list", async () => {
    const page = await Blog({
      searchParams: Promise.resolve({ q: "Next.js" }),
    });
    render(page);

    expect(screen.getByTestId("blog-query")).toHaveTextContent("Next.js");
  });

  test("fetches blogs from Strapi", async () => {
    await renderBlogPage();

    expect(mockGetBlogs).toHaveBeenCalledTimes(1);
  });

  test("renders only one main heading", async () => {
    await renderBlogPage();

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  test("applies expected main container classes", async () => {
    await renderBlogPage();

    expect(screen.getByRole("main")).toHaveClass(
      "min-h-screen",
      "bg-background",
      "text-foreground",
    );
  });
});
