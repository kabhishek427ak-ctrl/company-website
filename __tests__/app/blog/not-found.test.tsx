import { render, screen } from "@testing-library/react";
import NotFound from "@/app/blog/not-found";

describe("Blog NotFound Component", () => {
  test("renders the 404 heading", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", { level: 1, name: "404" }),
    ).toBeInTheDocument();
  });

  test("renders Blog Not Found heading", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Blog Not Found",
      }),
    ).toBeInTheDocument();
  });

  test("renders the not found message", () => {
    render(<NotFound />);
    ``;

    expect(
      screen.getByText(
        "Sorry, the blog post you are looking for doesn't exist.",
      ),
    ).toBeInTheDocument();
  });

  test("renders Back to Blogs link", () => {
    render(<NotFound />);

    const link = screen.getByRole("link", {
      name: "Back to Blogs",
    });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/blog");
  });

  test("applies expected container styling", () => {
    const { container } = render(<NotFound />);

    expect(container.firstChild).toHaveClass(
      "min-h-[60vh]",
      "flex",
      "flex-col",
      "items-center",
      "justify-center",
      "text-center",
    );
  });
});
