import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import useSWR from "swr";
import LiveBlogFeed from "@/components/LiveBlogFeed";
import type { BlogPost } from "@/lib/types";

jest.mock("swr", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("@/components/BlogCard", () => ({
  __esModule: true,
  default: ({
    title,
    subTitle,
    slug,
    author,
    priority,
  }: {
    title: string;
    subTitle: string;
    slug: string;
    author: string;
    priority?: boolean;
  }) => (
    <article data-testid="blog-card">
      <h2>{title}</h2>
      <p>{subTitle}</p>
      <p>{author}</p>
      <a href={`/blog/${slug}`}>Read More</a>
      <span data-testid="priority">{priority ? "Priority" : "Normal"}</span>
    </article>
  ),
}));

const mockUseSWR = useSWR as jest.Mock;

const mockBlogs = [
  {
    documentId: "1",
    title: "Next.js Development",
    subTitle: "Learn Next.js from basics",
    slug: "nextjs-development",
    author: "John",
    publishedAt: "2026-12-01",
    coverImage: { url: "/uploads/nextjs.jpg" },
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
  {
    documentId: "3",
    title: "Node.js Guide",
    subTitle: "Backend development with Node",
    slug: "nodejs-guide",
    author: "David",
    publishedAt: null,
    coverImage: null,
  },
] as unknown as BlogPost[];

const mockMutate = jest.fn();

describe("LiveBlogFeed component", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockUseSWR.mockReturnValue({
      data: undefined,
      error: undefined,
      isLoading: true,
      mutate: mockMutate,
    });
  });

  test("renders loading message", () => {
    render(<LiveBlogFeed />);

    expect(screen.getByText("Loading blogs...")).toBeInTheDocument();
  });

  test("renders error message when API request fails", () => {
    mockUseSWR.mockReturnValue({
      data: undefined,
      error: new Error("API failed"),
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    expect(screen.getByText("Unable to load blogs.")).toBeInTheDocument();
  });

  test("calls mutate when Retry button is clicked", () => {
    mockUseSWR.mockReturnValue({
      data: undefined,
      error: new Error("API failed"),
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    expect(mockMutate).toHaveBeenCalledTimes(1);
  });

  test("renders blog cards when data is available", () => {
    mockUseSWR.mockReturnValue({
      data: { data: mockBlogs },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    expect(screen.getAllByTestId("blog-card")).toHaveLength(3);

    expect(screen.getByText("Next.js Development")).toBeInTheDocument();
    expect(screen.getByText("React Fundamentals")).toBeInTheDocument();
    expect(screen.getByText("Node.js Guide")).toBeInTheDocument();
  });

  test("renders empty message when there are no blogs", () => {
    mockUseSWR.mockReturnValue({
      data: { data: [] },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    expect(
      screen.getByText("No matching blog posts found."),
    ).toBeInTheDocument();
  });

  test("filters blogs by title", () => {
    mockUseSWR.mockReturnValue({
      data: { data: mockBlogs },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Next.js" },
    });

    expect(screen.getByText("Next.js Development")).toBeInTheDocument();
    expect(screen.queryByText("React Fundamentals")).not.toBeInTheDocument();
  });

  test("filters blogs by subtitle", () => {
    mockUseSWR.mockReturnValue({
      data: { data: mockBlogs },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Backend development" },
    });

    expect(screen.getByText("Node.js Guide")).toBeInTheDocument();
    expect(screen.queryByText("React Fundamentals")).not.toBeInTheDocument();
  });

  test("filters blogs by author", () => {
    mockUseSWR.mockReturnValue({
      data: { data: mockBlogs },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Alex" },
    });

    expect(screen.getByText("React Fundamentals")).toBeInTheDocument();
    expect(screen.queryByText("Next.js Development")).not.toBeInTheDocument();
  });

  test("search is case-insensitive", () => {
    mockUseSWR.mockReturnValue({
      data: { data: mockBlogs },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "NEXT.JS" },
    });

    expect(screen.getByText("Next.js Development")).toBeInTheDocument();
  });

  test("shows empty message when search has no matches", () => {
    mockUseSWR.mockReturnValue({
      data: { data: mockBlogs },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Angular" },
    });

    expect(
      screen.getByText("No matching blog posts found."),
    ).toBeInTheDocument();
  });

  test("marks only the first blog as priority", () => {
    mockUseSWR.mockReturnValue({
      data: { data: mockBlogs },
      error: undefined,
      isLoading: false,
      mutate: mockMutate,
    });

    render(<LiveBlogFeed />);

    const priorities = screen.getAllByTestId("priority");

    expect(priorities[0]).toHaveTextContent("Priority");
    expect(priorities[1]).toHaveTextContent("Normal");
    expect(priorities[2]).toHaveTextContent("Normal");
  });

  test("uses the correct SWR API endpoint and refresh settings", () => {
    render(<LiveBlogFeed />);

    expect(mockUseSWR).toHaveBeenCalledWith(
      "/api/blogs",
      expect.any(Function),
      {
        refreshInterval: 60000,
        revalidateOnFocus: true,
      },
    );
  });
});
