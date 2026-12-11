import { render, screen } from "@testing-library/react";
import BlogCardSkeleton from "@/components/BlogCardSkeleton";

describe("BlogCardSkeleton", () => {
  it("renders the skeleton article", () => {
    const { container } = render(<BlogCardSkeleton />);

    expect(container.querySelector("article")).toBeInTheDocument();
  });

  it("hides decorative skeleton elements from screen readers", () => {
    const { container } = render(<BlogCardSkeleton />);

    expect(container.querySelector("article")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("does not render actual blog content", () => {
    render(<BlogCardSkeleton />);

    expect(screen.queryByText("Read More")).not.toBeInTheDocument();
  });
});
