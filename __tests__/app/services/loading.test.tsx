import { render } from "@testing-library/react";
import Loading from "@/app/services/loading";

describe("Services Loading Component", () => {
  test("renders the loading spinner", () => {
    const { container } = render(<Loading />);

    expect(container.firstChild?.firstChild).toBeInTheDocument();
  });

  test("applies animate-spin class", () => {
    const { container } = render(<Loading />);

    const spinner = container.querySelector('[aria-hidden="true"]');

    expect(spinner).toHaveClass("animate-spin");
  });

  test("applies circular styling", () => {
    const { container } = render(<Loading />);

    const spinner = container.querySelector('[aria-hidden="true"]');

    expect(spinner).toHaveClass("rounded-full");
  });

  test("applies spinner dimensions", () => {
    const { container } = render(<Loading />);

    const spinner = container.querySelector('[aria-hidden="true"]');

    expect(spinner).toHaveClass("h-12", "w-12");
  });

  test("applies the theme-aware bottom border", () => {
    const { container } = render(<Loading />);

    const spinner = container.querySelector('[aria-hidden="true"]');

    expect(spinner).toHaveClass(
      "border-4",
      "border-border",
      "border-b-primary",
    );
  });

  test("centers spinner inside full-screen container", () => {
    const { container } = render(<Loading />);

    expect(container.firstChild).toHaveClass(
      "flex",
      "items-center",
      "justify-center",
      "min-h-screen",
    );
  });
});
