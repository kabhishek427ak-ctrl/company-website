import { Suspense } from "react";
import { render, screen } from "@testing-library/react";

import Page, { ServiceDetails } from "@/app/services/[slug]/page";

import { getServiceBySlug, getStrapiMediaUrl } from "@/lib/strapi";

import { notFound } from "next/navigation";

// Mock Next.js Image
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({
    fill,
    priority,
    unoptimized,
    sizes,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & {
    fill?: boolean;
    priority?: boolean;
    unoptimized?: boolean;
    sizes?: string;
  }) => <img {...props} />,
}));

// Mock Next.js Link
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

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

// Mock Strapi helpers
jest.mock("@/lib/strapi", () => ({
  getServiceBySlug: jest.fn(),
  getStrapiMediaUrl: jest.fn(),
}));

const mockGetServiceBySlug = jest.mocked(getServiceBySlug);
const mockGetStrapiMediaUrl = jest.mocked(getStrapiMediaUrl);
const mockNotFound = jest.mocked(notFound);

const mockService = {
  title: "Web Development",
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

    mockGetStrapiMediaUrl.mockReturnValue(
      "https://example.com/web-development.jpg",
    );
  });

  describe("Page Component", () => {
    it("should render Suspense boundary", () => {
      const element = Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      expect(element.type).toBe(Suspense);
    });

    it("should display loading fallback", () => {
      const element = Page({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(element.props.fallback);

      expect(screen.getByText("Loading service...")).toBeInTheDocument();
    });
  });

  describe("ServiceDetails Component", () => {
    it("should fetch service using the provided slug", async () => {
      const result = await ServiceDetails({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(mockGetServiceBySlug).toHaveBeenCalledWith("web-development");
    });

    it("should render service title", async () => {
      const result = await ServiceDetails({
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
      const result = await ServiceDetails({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(screen.getByText(mockService.description)).toBeInTheDocument();
    });

    it("should render service pricing", async () => {
      const result = await ServiceDetails({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(screen.getByText("Starting at ₹15,000")).toBeInTheDocument();

      expect(screen.getByText("Pricing")).toBeInTheDocument();
    });

    it("should render service image when image URL exists", async () => {
      const result = await ServiceDetails({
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
        ...mockService,
        id: 1,
        documentId: "service-test-id",
        slug: "web-development",
        image: [],
      };

      mockGetServiceBySlug.mockResolvedValue(serviceWithoutImage);
      mockGetStrapiMediaUrl.mockReturnValue(undefined);

      const result = await ServiceDetails({
        params: Promise.resolve({
          slug: "web-development",
        }),
      });

      render(result);

      expect(
        screen.getByText("Web Development", {
          selector: "span",
        }),
      ).toBeInTheDocument();

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("should call notFound when service does not exist", async () => {
      mockGetServiceBySlug.mockResolvedValue(null);

      await expect(
        ServiceDetails({
          params: Promise.resolve({
            slug: "unknown-service",
          }),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");

      expect(mockNotFound).toHaveBeenCalledTimes(1);
    });

    it("should render back to services navigation", async () => {
      const result = await ServiceDetails({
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
      const result = await ServiceDetails({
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
      const result = await ServiceDetails({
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
      const result = await ServiceDetails({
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
      const result = await ServiceDetails({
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
