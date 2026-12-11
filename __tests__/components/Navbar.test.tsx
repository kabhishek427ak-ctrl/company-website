import { render, screen, fireEvent } from "@testing-library/react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

jest.mock("@/components/ThemeToggle", () => ({
  __esModule: true,
  default: () => <button>Theme Toggle</button>,
}));

const mockUsePathname = usePathname as jest.Mock;

describe("Navbar component", () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue("/");
  });

  test("renders company logo", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Company ." })).toHaveAttribute(
      "href",
      "/",
    );
  });

  test("renders all desktop navigation links", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "Team" })).toHaveAttribute(
      "href",
      "/team",
    );
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute(
      "href",
      "/services",
    );
    expect(screen.getByRole("link", { name: "Blog" })).toHaveAttribute(
      "href",
      "/blog",
    );
  });

  test("renders desktop Contact Us link", () => {
    render(<Navbar />);

    const contactLinks = screen.getAllByRole("link", {
      name: "Contact Us →",
    });

    expect(contactLinks).toHaveLength(1);
    expect(contactLinks[0]).toHaveAttribute("href", "/contact");
  });

  test("renders theme toggle in desktop and mobile actions", () => {
    render(<Navbar />);

    expect(
      screen.getAllByRole("button", { name: "Theme Toggle" }),
    ).toHaveLength(2);
  });

  test("highlights the Home link on homepage", () => {
    mockUsePathname.mockReturnValue("/");

    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveClass(
      "text-blue-600",
    );
  });

  test("highlights the About link on About page", () => {
    mockUsePathname.mockReturnValue("/about");

    render(<Navbar />);

    expect(screen.getByRole("link", { name: "About" })).toHaveClass(
      "text-blue-600",
    );
  });

  test("highlights Services for a nested service route", () => {
    mockUsePathname.mockReturnValue("/services/web-development");

    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Services" })).toHaveClass(
      "text-blue-600",
    );
  });

  test("does not highlight Home on another route", () => {
    mockUsePathname.mockReturnValue("/about");

    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Home" })).not.toHaveClass(
      "text-blue-600",
    );
  });

  test("mobile menu is initially closed", () => {
    render(<Navbar />);

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );

    expect(screen.queryByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "About" })).toHaveLength(1);
  });

  test("opens mobile menu when menu button is clicked", () => {
    render(<Navbar />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    expect(screen.getAllByRole("link", { name: "About" })).toHaveLength(2);
  });

  test("closes mobile menu when close button is clicked", () => {
    render(<Navbar />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );

    expect(screen.getAllByRole("link", { name: "About" })).toHaveLength(1);
  });

  test("closes mobile menu after clicking a mobile navigation link", () => {
    render(<Navbar />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    const aboutLinks = screen.getAllByRole("link", { name: "About" });

    fireEvent.click(aboutLinks[1]);

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  test("closes mobile menu after clicking mobile Contact Us", () => {
    render(<Navbar />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    const contactLinks = screen.getAllByRole("link", {
      name: "Contact Us →",
    });

    fireEvent.click(contactLinks[1]);

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
