import { render, screen } from "@testing-library/react";
import BlogCard from "@/components/BlogCard";
import { formatDate } from "@/lib/utils/formatDate";

describe("BlogCard Component", () => {
  const defaultProps = {
    title: "Learning Next.js",
    subTitle: "A beginner's guide to Next.js",
    slug: "learning-nextjs",
    author: "Admin",
    publishedAt: "2026-12-01T10:00:00.000Z",
    image: "https://example.com/blog.jpg",
  };

  // Test 1: Component renders successfully
  it("should render the BlogCard component", () => {
    render(<BlogCard {...defaultProps} />);

    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  // Test 2: Blog title
  it("should display the blog title", () => {
    render(<BlogCard {...defaultProps} />);

    expect(
      screen.getByRole("heading", {
        name: "Learning Next.js",
      }),
    ).toBeInTheDocument();
  });

  // Test 3: Blog subtitle
  it("should display the blog subtitle", () => {
    render(<BlogCard {...defaultProps} />);

    expect(
      screen.getByText("A beginner's guide to Next.js"),
    ).toBeInTheDocument();
  });

  // Test 4: Author name
  it("should display the author name", () => {
    render(<BlogCard {...defaultProps} />);

    expect(screen.getByText(/Admin/)).toBeInTheDocument();
  });

  // Test 5: Published date
  it("should display the formatted published date", () => {
    render(<BlogCard {...defaultProps} />);

    const formattedDate = formatDate(defaultProps.publishedAt);

    expect(screen.getByText(new RegExp(formattedDate))).toBeInTheDocument();
  });

  // Test 6: Missing published date
  it("should display Date unavailable when publishedAt is null", () => {
    render(<BlogCard {...defaultProps} publishedAt={null} />);

    expect(screen.getByText(/Date unavailable/)).toBeInTheDocument();
  });

  // Test 7: Blog image
  it("should display the blog image when image is provided", () => {
    render(<BlogCard {...defaultProps} />);

    expect(
      screen.getByRole("img", {
        name: "Learning Next.js",
      }),
    ).toBeInTheDocument();
  });

  // Test 8: Missing image
  it("should not display an image when image is not provided", () => {
    render(<BlogCard {...defaultProps} image={undefined} />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  // Test 9: Blog navigation
  it("should link to the correct blog detail page", () => {
    render(<BlogCard {...defaultProps} />);

    expect(
      screen.getByRole("link", {
        name: /Read More/,
      }),
    ).toHaveAttribute("href", "/blog/learning-nextjs");
  });

  // Test 10: Priority image loading
  it("should load the image eagerly when priority is true", () => {
    render(<BlogCard {...defaultProps} priority={true} />);

    expect(screen.getByRole("img")).toHaveAttribute("loading", "eager");
  });

  // Test 11: Default lazy loading
  it("should load the image lazily by default", () => {
    render(<BlogCard {...defaultProps} />);

    expect(screen.getByRole("img")).toHaveAttribute("loading", "lazy");
  });
});
