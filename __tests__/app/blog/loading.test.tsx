import { render, screen } from "@testing-library/react";
import Loading from "@/app/blog/loading";

describe("Blog Loading Component", () => {
  test("renders the loading message", () => {
    render(<Loading />);

    expect(screen.getByText("Loading blogs...")).toBeInTheDocument();
  });

  test("renders loading message as a paragraph", () => {
    render(<Loading />);

    expect(screen.getByText("Loading blogs...").tagName).toBe("P");
  });

  test("applies the animate-pulse class", () => {
    render(<Loading />);

    expect(screen.getByText("Loading blogs...")).toHaveClass("animate-pulse");
  });

  test("applies the expected layout classes", () => {
    const { container } = render(<Loading />);

    expect(container.firstChild).toHaveClass(
      "flex",
      "items-center",
      "justify-center",
      "min-h-screen",
      "bg-background",
      "px-6",
      "py-16",
    );
  });

  test("renders only one loading message", () => {
    render(<Loading />);

    expect(screen.getAllByText("Loading blogs...")).toHaveLength(1);
  });
});
