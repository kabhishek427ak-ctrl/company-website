import { render, screen, fireEvent } from "@testing-library/react";
import About from "@/app/about/page";
import { useRouter } from "next/navigation";

const mockPush = jest.fn();
const mockBack = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("About Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
      back: mockBack,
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

  test("navigates to contact page when Contact Us is clicked", () => {
    render(<About />);

    fireEvent.click(screen.getByRole("button", { name: "Contact Us" }));

    expect(mockPush).toHaveBeenCalledWith("/contact");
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

  test("navigates to contact page when Get In Touch is clicked", () => {
    render(<About />);

    fireEvent.click(screen.getByRole("button", { name: /get in touch/i }));

    expect(mockPush).toHaveBeenCalledWith("/contact");
  });

  test("navigates back when Go Back is clicked", () => {
    render(<About />);

    fireEvent.click(screen.getByRole("button", { name: /go back/i }));

    expect(mockBack).toHaveBeenCalledTimes(1);
  });
});
