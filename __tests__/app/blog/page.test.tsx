import { render, screen } from "@testing-library/react";
import Blog from "@/app/blog/page";

jest.mock("@/components/LiveBlogFeed", () => {
  return function MockLiveBlogFeed() {
    return <div data-testid="live-blog-feed">Mock Blog Feed</div>;
  };
});

describe("Blog Listing Page", () => {
  test("renders the blog page", () => {
    render(<Blog />);

    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  test("renders Our Blog label", () => {
    render(<Blog />);

    expect(screen.getByText("Our Blog")).toBeInTheDocument();
  });

  test("renders the main heading", () => {
    render(<Blog />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Insights & Ideas",
      }),
    ).toBeInTheDocument();
  });

  test("renders the blog introduction", () => {
    render(<Blog />);

    expect(
      screen.getByText(
        /Explore our latest articles, industry insights, tutorials, and ideas/,
      ),
    ).toBeInTheDocument();
  });

  test("renders Latest Articles heading", () => {
    render(<Blog />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Latest Articles",
      }),
    ).toBeInTheDocument();
  });

  test("renders the latest articles description", () => {
    render(<Blog />);

    expect(
      screen.getByText("Discover our latest thoughts and updates."),
    ).toBeInTheDocument();
  });

  test("renders LiveBlogFeed component", () => {
    render(<Blog />);

    expect(screen.getByTestId("live-blog-feed")).toBeInTheDocument();
  });

  test("renders only one main heading", () => {
    render(<Blog />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  test("applies expected main container classes", () => {
    render(<Blog />);

    expect(screen.getByRole("main")).toHaveClass(
      "min-h-screen",
      "bg-gray-50",
      "dark:bg-gray-950",
    );
  });
});
