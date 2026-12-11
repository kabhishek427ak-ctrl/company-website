import { render, screen } from "@testing-library/react";
import Footer from "@/components/Footer";

describe("Footer component", () => {
  test("renders the footer element", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  test("renders the company name", () => {
    render(<Footer />);

    expect(
      screen.getByRole("heading", { name: "Company Website" }),
    ).toBeInTheDocument();
  });

  test("renders the company description", () => {
    render(<Footer />);

    expect(
      screen.getByText("Building digital experiences for the future."),
    ).toBeInTheDocument();
  });

  test("renders the copyright notice", () => {
    render(<Footer />);

    expect(
      screen.getByText("© 2026 Company Website. All rights reserved."),
    ).toBeInTheDocument();
  });

  test("renders the footer with expected styling classes", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toHaveClass(
      "bg-gray-900",
      "text-white",
      "py-8",
      "px-6",
    );
  });
});
