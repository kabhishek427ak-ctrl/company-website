import { render, screen } from "@testing-library/react";
import ServicesPage, { generateMetadata } from "@/app/services/page";
import { getServices } from "@/lib/services/services";
import { getStrapiMediaUrl } from "@/lib/services/media";

jest.mock("@/lib/services/services", () => ({
  getServices: jest.fn(),
}));

jest.mock("@/lib/services/media", () => ({
  getStrapiMediaUrl: jest.fn(),
}));

jest.mock("@/components/ServiceCard", () => ({
  __esModule: true,
  default: ({
    title,
    description,
    price,
    slug,
    image,
  }: {
    title: string;
    description: string;
    price: string;
    slug: string;
    image?: string;
  }) => (
    <article
      data-testid="service-card"
      data-slug={slug}
      data-image={image ?? ""}
    >
      <h2>{title}</h2>
      <p>{description}</p>
      <span>{price}</span>
    </article>
  ),
}));

describe("Services Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("exports canonical SEO metadata", () => {
    expect(generateMetadata()).toMatchObject({
      title: "Services",
      alternates: { canonical: "/services" },
    });
  });

  test("renders the page heading", async () => {
    (getServices as jest.Mock).mockResolvedValue([]);

    const page = await ServicesPage();
    render(page);

    expect(
      screen.getByRole("heading", { name: "Our Services" }),
    ).toBeInTheDocument();
  });

  test("renders service cards returned by Strapi", async () => {
    (getServices as jest.Mock).mockResolvedValue([
      {
        id: 1,
        title: "Web Development",
        description: "Custom websites",
        price: "Starting at ₹15,000",
        slug: "web-development",
        image: [],
      },
      {
        id: 2,
        title: "UI/UX Design",
        description: "Modern designs",
        price: "Starting at ₹8,000",
        slug: "ui-ux-design",
        image: [],
      },
    ]);

    const page = await ServicesPage();
    render(page);

    expect(screen.getAllByTestId("service-card")).toHaveLength(2);
    expect(screen.getByText("Web Development")).toBeInTheDocument();
    expect(screen.getByText("UI/UX Design")).toBeInTheDocument();
  });

  test("converts the Strapi image URL", async () => {
    (getServices as jest.Mock).mockResolvedValue([
      {
        id: 1,
        title: "Web Development",
        description: "Custom websites",
        price: "Starting at ₹15,000",
        slug: "web-development",
        image: [{ url: "/uploads/website.png" }],
      },
    ]);

    (getStrapiMediaUrl as jest.Mock).mockReturnValue(
      "https://cms.example.com/uploads/website.png",
    );

    const page = await ServicesPage();
    render(page);

    expect(getStrapiMediaUrl).toHaveBeenCalledWith("/uploads/website.png");

    expect(screen.getByTestId("service-card")).toHaveAttribute(
      "data-image",
      "https://cms.example.com/uploads/website.png",
    );
  });

  test("renders no cards when Strapi returns an empty array", async () => {
    (getServices as jest.Mock).mockResolvedValue([]);

    const page = await ServicesPage();
    render(page);

    expect(screen.queryByTestId("service-card")).not.toBeInTheDocument();
  });

  test("calls getServices to fetch service data", async () => {
    (getServices as jest.Mock).mockResolvedValue([]);

    const page = await ServicesPage();
    render(page);

    expect(getServices).toHaveBeenCalledTimes(1);
  });
});
