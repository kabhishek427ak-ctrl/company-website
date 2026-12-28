import { render, screen } from "@testing-library/react";
import Footer from "@/components/Footer";

jest.mock("next/cache", () => ({
  cacheLife: jest.fn(),
}));

describe("Footer component", () => {
  test("renders the footer element", async () => {
    render(await Footer());

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  test("renders the company name", async () => {
    render(await Footer());

    expect(
      screen.getByRole("heading", { name: "Company Website" }),
    ).toBeInTheDocument();
  });

  test("renders the company description", async () => {
    render(await Footer());

    expect(
      screen.getByText("Building digital experiences for the future."),
    ).toBeInTheDocument();
  });

  test("renders the copyright notice", async () => {
    render(await Footer());

    expect(
      screen.getByText(/Company Website\. All rights reserved\./),
    ).toHaveTextContent(
      `${new Date().getFullYear()} Company Website. All rights reserved.`,
    );
  });

  test("renders the footer with expected styling classes", async () => {
    render(await Footer());

    expect(screen.getByRole("contentinfo")).toHaveClass(
      "border-t",
      "border-border",
      "bg-background-secondary",
      "py-8",
      "px-6",
      "text-foreground",
    );
  });
});
