import { render, screen } from "@testing-library/react";
import Loading from "@/app/services/loading";

describe("Services Loading Component", () => {
  test("renders the loading spinner", () => {
    const { container } = render(<Loading />);

    expect(container.firstChild?.firstChild).toBeInTheDocument();
  });

  test("applies animate-spin class", () => {
    const { container } = render(<Loading />);

    const spinner = container.firstChild?.firstChild;

    expect(spinner).toHaveClass("animate-spin");
  });

  test("applies circular styling", () => {
    const { container } = render(<Loading />);

    const spinner = container.firstChild?.firstChild;

    expect(spinner).toHaveClass("rounded-full");
  });

  test("applies spinner dimensions", () => {
    const { container } = render(<Loading />);

    const spinner = container.firstChild?.firstChild;

    expect(spinner).toHaveClass("h-12", "w-12");
  });

  test("applies blue bottom border", () => {
    const { container } = render(<Loading />);

    const spinner = container.firstChild?.firstChild;

    expect(spinner).toHaveClass("border-b-4", "border-blue-500");
  });

  test("centers spinner inside full-screen container", () => {
    const { container } = render(<Loading />);

    expect(container.firstChild).toHaveClass(
      "flex",
      "justify-center",
      "items-center",
      "min-h-screen",
    );
  });
});
