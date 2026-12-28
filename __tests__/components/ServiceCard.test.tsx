import { render, screen } from "@testing-library/react";
import ServiceCard from "@/components/ServiceCard";

const mockProps = {
  title: "Web Development",
  description: "Professional website development services.",
  price: "Starting at ₹15,000",
  slug: "web-development",
  image: "https://example.com/web-development.jpg",
};

describe("ServiceCard component", () => {
  test("renders the service title", () => {
    render(<ServiceCard {...mockProps} />);

    expect(
      screen.getByRole("heading", { name: "Web Development" }),
    ).toBeInTheDocument();
  });

  test("renders the service description", () => {
    render(<ServiceCard {...mockProps} />);

    expect(
      screen.getByText("Professional website development services."),
    ).toBeInTheDocument();
  });

  test("renders the service price", () => {
    render(<ServiceCard {...mockProps} />);

    expect(screen.getByText("Starting at ₹15,000")).toBeInTheDocument();
  });

  test("renders the Our Services label", () => {
    render(<ServiceCard {...mockProps} />);

    expect(screen.getByText("Our Services")).toBeInTheDocument();
  });

  test("renders the service image when image is provided", () => {
    render(<ServiceCard {...mockProps} />);

    const image = screen.getByRole("img", {
      name: "Web Development",
    });

    expect(image).toHaveAttribute(
      "src",
      expect.stringContaining(encodeURIComponent(mockProps.image)),
    );
  });

  test("renders fallback icon when image is not provided", () => {
    render(<ServiceCard {...mockProps} image={undefined} />);

    expect(
      screen.getByRole("img", { name: "Service placeholder" }),
    ).toBeInTheDocument();
  });

  test("renders fallback icon when image is empty", () => {
    render(<ServiceCard {...mockProps} image="" />);

    expect(
      screen.getByRole("img", { name: "Service placeholder" }),
    ).toBeInTheDocument();
  });

  test("renders View Details link with correct service URL", () => {
    render(<ServiceCard {...mockProps} />);

    expect(screen.getByRole("link", { name: /View Details/ })).toHaveAttribute(
      "href",
      "/services/web-development",
    );
  });

  test("uses the supplied slug for the details link", () => {
    render(<ServiceCard {...mockProps} slug="ui-ux-design" />);

    expect(screen.getByRole("link", { name: /View Details/ })).toHaveAttribute(
      "href",
      "/services/ui-ux-design",
    );
  });

  test("renders the pricing label", () => {
    render(<ServiceCard {...mockProps} />);

    expect(screen.getByText("Pricing")).toBeInTheDocument();
  });

  test("renders the article element", () => {
    render(<ServiceCard {...mockProps} />);

    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  test("renders expected card styling classes", () => {
    render(<ServiceCard {...mockProps} />);

    expect(screen.getByRole("article")).toHaveClass(
      "group",
      "flex",
      "h-full",
      "flex-col",
      "overflow-hidden",
      "rounded-2xl",
      "border",
      "border-border",
      "bg-surface",
    );
  });
});
