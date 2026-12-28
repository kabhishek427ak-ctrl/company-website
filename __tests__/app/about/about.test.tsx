import { render, screen } from "@testing-library/react";
import About, { metadata } from "@/app/about/page";

describe("About Page", () => {
  test("exports the expected metadata", () => {
    expect(metadata).toEqual({
      title: "About Us",
      description:
        "Learn more about Company Website and our approach to digital solutions.",
    });
  });

  test("renders the About page", () => {
    render(<About />);

    expect(screen.getByText("About Our Company")).toBeInTheDocument();
  });

  test("renders the main hero heading", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /turning ideas into digital experiences/i,
      }),
    ).toBeInTheDocument();
  });

  test("renders the hero description", () => {
    render(<About />);

    expect(
      screen.getByText(/helping businesses succeed through modern technology/i),
    ).toBeInTheDocument();
  });

  test("renders Meet Our Team link", () => {
    render(<About />);

    expect(
      screen.getByRole("link", { name: /meet our team/i }),
    ).toHaveAttribute("href", "/team");
  });

  test("renders a Contact Us link", () => {
    render(<About />);

    expect(screen.getByRole("link", { name: "Contact Us" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  test("renders company introduction section", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", {
        name: "Building solutions that make a difference",
      }),
    ).toBeInTheDocument();
  });

  test("renders innovation and creativity content", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", {
        name: "Innovation meets creativity.",
      }),
    ).toBeInTheDocument();
  });

  test("renders Mission, Vision and Values section", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", {
        name: "Our mission, vision and values",
      }),
    ).toBeInTheDocument();
  });

  test("renders all three company values", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "Our Mission" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Our Vision" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Our Values" }),
    ).toBeInTheDocument();
  });

  test("renders descriptions for all three values", () => {
    render(<About />);

    expect(
      screen.getByText(/help businesses grow through innovative technology/i),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/create meaningful digital experiences/i),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/creativity, transparency, collaboration/i),
    ).toBeInTheDocument();
  });

  test("renders the call to action section", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", {
        name: "Let's build something great together.",
      }),
    ).toBeInTheDocument();
  });

  test("renders a Get In Touch link", () => {
    render(<About />);

    expect(screen.getByRole("link", { name: /get in touch/i })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  test("renders a Back to Home link", () => {
    render(<About />);

    expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
