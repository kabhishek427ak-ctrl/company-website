import { render, screen } from "@testing-library/react";

import Home, { instant } from "@/app/page";
import { getServices } from "@/lib/services/services";

jest.mock("@/lib/services/services", () => ({
  getServices: jest.fn(),
}));

jest.mock("@/components/FeaturedBlogs", () => {
  return function MockFeaturedBlogs() {
    return <div data-testid="featured-blogs">Featured Blogs Component</div>;
  };
});

async function renderHome() {
  return render(await Home());
}

describe("Home Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (getServices as jest.Mock).mockResolvedValue([]);
  });

  test("allows the CMS-backed route to block during navigation", () => {
    expect(instant).toBe(false);
  });

  test("renders the home page", async () => {
    await renderHome();
    expect(screen.getByText("Digital Innovation Agency")).toBeInTheDocument();
  });

  test("renders the main hero heading", async () => {
    await renderHome();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /we build digital experiences that move businesses forward/i,
      }),
    ).toBeInTheDocument();
  });

  test("renders the hero description", async () => {
    await renderHome();
    expect(
      screen.getByText(
        /we transform ambitious ideas into meaningful digital products/i,
      ),
    ).toBeInTheDocument();
  });

  test("renders Explore Our Services link", async () => {
    await renderHome();
    expect(
      screen.getByRole("link", { name: /explore our services/i }),
    ).toHaveAttribute("href", "/services");
  });

  test("renders Let's Talk link", async () => {
    await renderHome();
    expect(screen.getByRole("link", { name: /let's talk/i })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  test("renders services section heading", async () => {
    await renderHome();
    expect(
      screen.getByRole("heading", {
        name: "Solutions built for your success",
      }),
    ).toBeInTheDocument();
  });

  test("renders CMS services when available", async () => {
    (getServices as jest.Mock).mockResolvedValue([
      {
        title: "CMS Development",
        description: "Content-managed websites.",
      },
      {
        title: "Product Design",
        description: "Thoughtful product experiences.",
      },
      {
        title: "Growth Marketing",
        description: "Sustainable digital growth.",
      },
    ]);

    await renderHome();

    expect(
      screen.getByRole("heading", { name: "CMS Development" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Product Design" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Growth Marketing" }),
    ).toBeInTheDocument();
  });

  test("renders the fallback service highlights when CMS is empty", async () => {
    await renderHome();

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

  test("propagates CMS failures instead of rendering fallback content", async () => {
    (getServices as jest.Mock).mockRejectedValue(new Error("CMS unavailable"));

    await expect(Home()).rejects.toThrow("CMS unavailable");
  });

  test("renders Learn More links for all services", async () => {
    await renderHome();
    const learnMoreLinks = screen.getAllByRole("link", {
      name: /learn more/i,
    });

    expect(learnMoreLinks).toHaveLength(3);
    learnMoreLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/services");
    });
  });

  test("renders View All Services link", async () => {
    await renderHome();
    expect(
      screen.getByRole("link", { name: /view all services/i }),
    ).toHaveAttribute("href", "/services");
  });

  test("renders blog section", async () => {
    await renderHome();
    expect(
      screen.getByRole("heading", { name: "Latest Insights & Articles" }),
    ).toBeInTheDocument();
  });

  test("renders View All Articles link", async () => {
    await renderHome();
    expect(
      screen.getByRole("link", { name: /view all articles/i }),
    ).toHaveAttribute("href", "/blog");
  });

  test("renders FeaturedBlogs component", async () => {
    await renderHome();
    expect(screen.getByTestId("featured-blogs")).toBeInTheDocument();
  });

  test("renders call to action section", async () => {
    await renderHome();
    expect(
      screen.getByRole("heading", { name: "Have a project in mind?" }),
    ).toBeInTheDocument();
  });

  test("renders Contact Us link in call to action", async () => {
    await renderHome();
    expect(screen.getByRole("link", { name: /contact us/i })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});
