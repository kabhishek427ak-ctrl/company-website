import { render, screen } from "@testing-library/react";
import ServicesLayout from "@/app/services/layout";

describe("Services Layout", () => {
  test("renders its children", () => {
    render(
      <ServicesLayout>
        <p>Services page content</p>
      </ServicesLayout>,
    );

    expect(screen.getByText("Services page content")).toBeInTheDocument();
  });

  test("renders children inside main element", () => {
    render(
      <ServicesLayout>
        <p>Services page content</p>
      </ServicesLayout>,
    );

    const main = screen.getByRole("main");

    expect(main).toContainElement(screen.getByText("Services page content"));
  });

  test("renders multiple children", () => {
    render(
      <ServicesLayout>
        <h1>Services</h1>
        <p>Explore our services</p>
      </ServicesLayout>,
    );

    expect(
      screen.getByRole("heading", { name: "Services" }),
    ).toBeInTheDocument();

    expect(screen.getByText("Explore our services")).toBeInTheDocument();
  });

  test("renders an empty main element when no children are provided", () => {
    render(<ServicesLayout>{null}</ServicesLayout>);

    expect(screen.getByRole("main")).toBeEmptyDOMElement();
  });

  test("renders only one main element", () => {
    render(
      <ServicesLayout>
        <p>Services content</p>
      </ServicesLayout>,
    );

    expect(screen.getAllByRole("main")).toHaveLength(1);
  });
});
