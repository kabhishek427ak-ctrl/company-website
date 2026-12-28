import { render, screen } from "@testing-library/react";

import Page, {
  generateMetadata,
  generateStaticParams,
} from "@/app/services/[slug]/page";

import { EMPTY_CONTENT_SLUG } from "@/lib/constants";
import { getServiceBySlug, getServices } from "@/lib/services/services";
import { getStrapiMediaUrl } from "@/lib/services/media";
import { notFound } from "next/navigation";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & {
      fill?: boolean;
      priority?: boolean;
      unoptimized?: boolean;
      sizes?: string;
    },
  ) => {
    const imageProps = Object.fromEntries(
      Object.entries(props).filter(
        ([key]) => !["fill", "priority", "unoptimized", "sizes"].includes(key),
      ),
    );
    // eslint-disable-next-line @next/next/no-img-element -- stand-in for next/image in this unit test.
    return <img {...imageProps} alt={props.alt ?? ""} />;
  },
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

jest.mock("@/lib/services/services", () => ({
  getServiceBySlug: jest.fn(),
  getServices: jest.fn(),
}));

jest.mock("@/lib/services/media", () => ({
  getStrapiMediaUrl: jest.fn(),
}));

const mockGetServiceBySlug = jest.mocked(getServiceBySlug);
const mockGetServices = jest.mocked(getServices);
const mockGetStrapiMediaUrl = jest.mocked(getStrapiMediaUrl);
const mockNotFound = jest.mocked(notFound);

const mockService = {
  title: "Web Development",
  slug: "web-development",
  description: "We build modern and scalable web applications for businesses.",
  price: "Starting at ₹15,000",
  image: [
    {
      url: "/uploads/web-development.jpg",
    },
  ],
};

describe("Service Details Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockGetServiceBySlug.mockResolvedValue(
      mockService as Awaited<ReturnType<typeof getServiceBySlug>>,
    );
    mockGetServices.mockResolvedValue([mockService] as Awaited<
      ReturnType<typeof getServices>
    >);

    mockGetStrapiMediaUrl.mockReturnValue(
      "https://example.com/web-development.jpg",
    );
  });

  describe("generateStaticParams", () => {
    it("returns the empty-content route when no services exist", async () => {
      mockGetServices.mockResolvedValue([]);

      await expect(generateStaticParams()).resolves.toEqual([
        { slug: EMPTY_CONTENT_SLUG },
      ]);
    });

    it("filters services without slugs", async () => {
      mockGetServices.mockResolvedValue([
        mockService,
        { ...mockService, slug: "" },
      ] as Awaited<ReturnType<typeof getServices>>);

      await expect(generateStaticParams()).resolves.toEqual([
        { slug: "web-development" },
      ]);
    });
  });

  describe("generateMetadata", () => {
    it("returns no-index metadata for the empty-content slug", async () => {
      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: EMPTY_CONTENT_SLUG }),
        }),
      ).resolves.toMatchObject({
        title: "Service Not Found",
        robots: { index: false, follow: false },
      });
      expect(mockGetServiceBySlug).not.toHaveBeenCalled();
    });

    it("returns no-index metadata when the service is missing", async () => {
      mockGetServiceBySlug.mockResolvedValue(null);

      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: "missing-service" }),
        }),
      ).resolves.toMatchObject({
        title: "Service Not Found",
        robots: { index: false, follow: false },
      });
    });

    it("returns canonical metadata for a found service", async () => {
      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: "web development" }),
        }),
      ).resolves.toMatchObject({
        title: mockService.title,
        description: mockService.description,
        alternates: { canonical: "/services/web%20development" },
      });
    });
  });

  describe("Page Component", () => {
    it("calls notFound for the empty-content slug", async () => {
      await expect(
        Page({ params: Promise.resolve({ slug: EMPTY_CONTENT_SLUG }) }),
      ).rejects.toThrow("NEXT_NOT_FOUND");

      expect(mockNotFound).toHaveBeenCalledTimes(1);
      expect(mockGetServiceBySlug).not.toHaveBeenCalled();
    });

    it("should fetch service using the provided slug", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(mockGetServiceBySlug).toHaveBeenCalledWith("web-development");
    });

    it("should render service title", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByRole("heading", {
          name: "Web Development",
          level: 1,
        }),
      ).toBeInTheDocument();
    });

    it("should render service description", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(screen.getByText(mockService.description)).toBeInTheDocument();
    });

    it("should render service pricing", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(screen.getByText("Starting at ₹15,000")).toBeInTheDocument();
      expect(screen.getByText("Pricing")).toBeInTheDocument();
    });

    it("should render service image when image URL exists", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      const image = screen.getByRole("img", {
        name: "Web Development",
      });

      expect(image).toBeInTheDocument();

      expect(image).toHaveAttribute(
        "src",
        "https://example.com/web-development.jpg",
      );

      expect(mockGetStrapiMediaUrl).toHaveBeenCalledWith(
        "/uploads/web-development.jpg",
      );
    });

    it("should render fallback when service image is missing", async () => {
      const serviceWithoutImage = {
        id: 2,
        documentId: "service-2",
        title: "Service Without Image",
        slug: "service-without-image",
        description: "Service description",
        price: "Starting at ₹10,000",
        image: [],
      };

      mockGetServiceBySlug.mockResolvedValue(
        serviceWithoutImage as Awaited<ReturnType<typeof getServiceBySlug>>,
      );

      mockGetStrapiMediaUrl.mockReturnValue(undefined);

      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByText("Service Without Image", {
          selector: "span",
        }),
      ).toBeInTheDocument();

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("should call notFound when service does not exist", async () => {
      mockGetServiceBySlug.mockResolvedValue(null);

      await expect(
        Page({
          params: Promise.resolve({
            slug: "unknown-service",
          }),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");

      expect(mockNotFound).toHaveBeenCalledTimes(1);
    });

    it("should propagate Strapi fetching errors", async () => {
      mockGetServiceBySlug.mockRejectedValue(
        new Error("Failed to fetch service"),
      );

      await expect(
        Page({
          params: Promise.resolve({
            slug: "web-development",
          }),
        }),
      ).rejects.toThrow("Failed to fetch service");
    });

    it("should render back to services navigation", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByRole("link", {
          name: /back to services/i,
        }),
      ).toHaveAttribute("href", "/services");
    });

    it("should render Get a Quote link", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByRole("link", {
          name: /get a quote/i,
        }),
      ).toHaveAttribute("href", "/contact");
    });

    it("should render Contact Our Team link", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByRole("link", {
          name: /contact our team/i,
        }),
      ).toHaveAttribute("href", "/contact");
    });

    it("should render bottom CTA heading", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByRole("heading", {
          name: "Ready to get started?",
        }),
      ).toBeInTheDocument();
    });

    it("should display customized quote message", async () => {
      const result = await Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByText("Contact us for a customized quote."),
      ).toBeInTheDocument();
    });
  });
});
