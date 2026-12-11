import { render, screen } from "@testing-library/react";
import ContactPage from "@/app/contact/page";

jest.mock("@/components/ContactForm", () => {
  return function MockContactForm() {
    return <div data-testid="contact-form">Mock Contact Form</div>;
  };
});

describe("Contact Page", () => {
  test("renders the Contact Us heading", () => {
    render(<ContactPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Contact Us",
      }),
    ).toBeInTheDocument();
  });

  test("renders the contact introduction", () => {
    render(<ContactPage />);

    expect(
      screen.getByText("Have a question? Send us a message."),
    ).toBeInTheDocument();
  });

  test("renders ContactForm component", () => {
    render(<ContactPage />);

    expect(screen.getByTestId("contact-form")).toBeInTheDocument();
  });

  test("renders only one main heading", () => {
    render(<ContactPage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  test("renders the main container", () => {
    render(<ContactPage />);

    expect(screen.getByRole("main")).toBeInTheDocument();
  });
});
