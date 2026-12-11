import { render, screen } from "@testing-library/react";
import NotFound from "@/app/services/not-found";

describe("Services Not Found Component", () => {
  test("renders the not found heading", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", { name: "Service Not Found" }),
    ).toBeInTheDocument();
  });

  test("renders the error description", () => {
    render(<NotFound />);

    expect(
      screen.getByText("The service you requested does not exist."),
    ).toBeInTheDocument();
  });

  test("renders the Back to Services link", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("link", { name: "Back to Services" }),
    ).toBeInTheDocument();
  });

  test("link navigates to the services page", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("link", { name: "Back to Services" }),
    ).toHaveAttribute("href", "/services");
  });

  test("applies the expected container styling", () => {
    const { container } = render(<NotFound />);

    expect(container.firstChild).toHaveClass(
      "min-h-[60vh]",
      "flex",
      "flex-col",
      "justify-center",
      "items-center",
    );
  });

  test("renders exactly one main heading", () => {
    render(<NotFound />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});
