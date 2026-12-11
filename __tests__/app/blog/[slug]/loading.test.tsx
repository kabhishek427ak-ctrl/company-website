import { render, screen } from "@testing-library/react";

import BlogDetailsLoading from "@/app/blog/[slug]/loading";

describe("BlogDetailsLoading", () => {
  it("renders the loading skeleton", () => {
    const { container } = render(<BlogDetailsLoading />);

    expect(container.querySelector("main")).toBeInTheDocument();
    expect(container.querySelector("article")).toBeInTheDocument();
  });

  it("shows an accessible loading status", () => {
    render(<BlogDetailsLoading />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading blog article...",
    );
  });

  it("marks the main content as busy", () => {
    const { container } = render(<BlogDetailsLoading />);

    expect(container.querySelector("main")).toHaveAttribute(
      "aria-busy",
      "true",
    );
  });

  it("renders the back navigation skeleton", () => {
    const { container } = render(<BlogDetailsLoading />);

    const backNavigation = container.querySelector("article > div:first-child");

    expect(backNavigation).toBeInTheDocument();
    expect(backNavigation).toHaveClass("rounded-full");
  });

  it("renders the article header skeleton", () => {
    const { container } = render(<BlogDetailsLoading />);

    const header = container.querySelector("header");

    expect(header).toBeInTheDocument();
    expect(header).toHaveClass("max-w-4xl");
  });

  it("renders the featured image placeholder with a 16:9 aspect ratio", () => {
    const { container } = render(<BlogDetailsLoading />);

    const imageSkeleton = container.querySelector(".aspect-\\[16\\/9\\]");

    expect(imageSkeleton).toBeInTheDocument();
    expect(imageSkeleton).toHaveClass("rounded-2xl");
  });

  it("renders the article content card", () => {
    const { container } = render(<BlogDetailsLoading />);

    const contentCard = container.querySelector(
      "article > div.rounded-2xl.border",
    );

    expect(contentCard).toBeInTheDocument();
    expect(contentCard).toHaveClass("bg-white", "dark:bg-gray-900");
  });

  it("renders animated skeleton elements", () => {
    const { container } = render(<BlogDetailsLoading />);

    expect(
      container.querySelector("article.animate-pulse"),
    ).toBeInTheDocument();

    expect(container.querySelectorAll(".bg-gray-200").length).toBeGreaterThan(
      0,
    );
  });

  it("renders the bottom navigation placeholder", () => {
    const { container } = render(<BlogDetailsLoading />);

    const bottomNavigation = container.querySelector(
      "article > div:last-child",
    );

    expect(bottomNavigation).toBeInTheDocument();
    expect(bottomNavigation).toHaveClass("justify-center");
  });
});
