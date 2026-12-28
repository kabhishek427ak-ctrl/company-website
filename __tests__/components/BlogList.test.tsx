import { render, screen } from "@testing-library/react";

import BlogList from "@/components/BlogList";
import type { BlogPost } from "@/lib/types";

jest.mock("@/components/BlogCard", () => ({
  __esModule: true,
  default: ({
    title,
    priority,
    image,
  }: {
    title: string;
    priority?: boolean;
    image?: string;
  }) => (
    <article data-testid="blog-card">
      <h2>{title}</h2>
      <span data-testid="priority">{priority ? "Priority" : "Normal"}</span>
      <span data-testid={`image-${title}`}>{image ?? "No image"}</span>
    </article>
  ),
}));

const blogs = [
  {
    documentId: "1",
    title: "Next.js Development",
    subTitle: "Learn Next.js from basics",
    slug: "nextjs-development",
    author: "John",
    publishedAt: "2026-12-01",
    coverImage: {
      id: 1,
      url: "/uploads/cover.png",
      alternativeText: "Cover image",
    },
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

describe("BlogList", () => {
  it("renders blog cards on the server without a client fetch", () => {
    render(<BlogList blogs={blogs} />);

    expect(screen.getAllByTestId("blog-card")).toHaveLength(2);
    expect(screen.getByRole("searchbox")).toHaveAttribute("name", "q");
    expect(screen.getByRole("button", { name: "Search" })).toHaveAttribute(
      "type",
      "submit",
    );
    expect(screen.getByTestId("image-Next.js Development")).toHaveTextContent(
      "http://localhost:1337/uploads/cover.png",
    );
  });

  it("filters blogs from the server query", () => {
    render(<BlogList blogs={blogs} query="react" />);

    expect(screen.getByText("React Fundamentals")).toBeInTheDocument();
    expect(screen.queryByText("Next.js Development")).not.toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveValue("react");
  });

  it("shows an empty state when no blog matches", () => {
    render(<BlogList blogs={blogs} query="angular" />);

    expect(
      screen.getByText("No matching blog posts found."),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("blog-card")).not.toBeInTheDocument();
  });

  it("marks only the first rendered blog as priority", () => {
    render(<BlogList blogs={blogs} />);

    expect(screen.getAllByTestId("priority")[0]).toHaveTextContent("Priority");
    expect(screen.getAllByTestId("priority")[1]).toHaveTextContent("Normal");
  });
});
