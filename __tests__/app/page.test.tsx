import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

// Mock the FeaturedBlogs component
jest.mock("@/components/FeaturedBlogs", () => {
  return function MockFeaturedBlogs() {
    return <div data-testid="featured-blogs">Featured Blogs Component</div>;
  };
});

describe("Home Page", () => {
  test("renders the home page", () => {
    render(<Home />);

    expect(screen.getByText("Digital Innovation Agency")).toBeInTheDocument();
  });

  test("renders the main hero heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /we build digital experiences that move businesses forward/i,
      }),
    ).toBeInTheDocument();
  });

  test("renders the hero description", () => {
    render(<Home />);

    expect(
      screen.getByText(
        /we transform ambitious ideas into meaningful digital products/i,
      ),
    ).toBeInTheDocument();
  });

  test("renders Explore Our Services link", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /explore our services/i }),
    ).toHaveAttribute("href", "/services");
  });

  test("renders Let&apos;s Talk link", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /let&apos;s talk/i }),
    ).toHaveAttribute("href", "/contact");
  });

  test("renders services section heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Solutions built for your success",
      }),
    ).toBeInTheDocument();
  });

  test("renders all three highlighted services", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { name: "Web Development" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "UI/UX Design" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Digital Marketing" }),
    ).toBeInTheDocument();
  });

  test("renders Learn More links for all services", () => {
    render(<Home />);

    const learnMoreLinks = screen.getAllByRole("link", {
      name: /learn more/i,
    });

    expect(learnMoreLinks).toHaveLength(3);

    learnMoreLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/services");
    });
  });

  test("renders View All Services link", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /view all services/i }),
    ).toHaveAttribute("href", "/services");
  });

  test("renders blog section", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Latest Insights & Articles",
      }),
    ).toBeInTheDocument();
  });

  test("renders View All Articles link", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /view all articles/i }),
    ).toHaveAttribute("href", "/blog");
  });

  test("renders FeaturedBlogs component", () => {
    render(<Home />);

    expect(screen.getByTestId("featured-blogs")).toBeInTheDocument();
  });

  test("renders call to action section", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Have a project in mind?",
      }),
    ).toBeInTheDocument();
  });

  test("renders Contact Us link in call to action", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: /contact us/i })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});
