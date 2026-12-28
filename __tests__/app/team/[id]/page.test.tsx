import { render, screen } from "@testing-library/react";

import Page, {
  generateMetadata,
  generateStaticParams,
} from "@/app/team/[id]/page";

import { EMPTY_CONTENT_SLUG } from "@/lib/constants";
import { getTeamMemberBySlug, getTeamMembers } from "@/lib/services/team";
import { getStrapiMediaUrl } from "@/lib/services/media";
import { notFound } from "next/navigation";

import { Suspense } from "react";

jest.mock("@/lib/services/team", () => ({
  getTeamMemberBySlug: jest.fn(),
  getTeamMembers: jest.fn(),
}));

jest.mock("@/lib/services/media", () => ({
  getStrapiMediaUrl: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (
    props: React.ComponentProps<"img"> & {
      fill?: boolean;
      unoptimized?: boolean;
      sizes?: string;
    },
  ) => {
    const imageProps = Object.fromEntries(
      Object.entries(props).filter(
        ([key]) => !["fill", "unoptimized", "sizes"].includes(key),
      ),
    );
    // eslint-disable-next-line @next/next/no-img-element -- stand-in for next/image in this unit test.
    return <img {...imageProps} alt={props.alt ?? ""} />;
  },
}));

const mockMember = {
  id: 1,
  name: "John Smith",
  designation: "Senior Developer",
  bio: "Experienced software developer.",
  photo: {
    url: "/uploads/john.png",
    alternativeText: "John Smith profile",
  },
};

type TeamMemberPageProps = {
  params: Promise<{ id: string }>;
};

async function getTeamMemberDetails(id = "1") {
  const page = Page({ params: Promise.resolve({ id }) });
  const details = page.props
    .children as React.ReactElement<TeamMemberPageProps>;
  const Details = details.type as (
    props: TeamMemberPageProps,
  ) => Promise<React.ReactElement>;

  return Details({ params: Promise.resolve({ id }) });
}

describe("Team Member Detail Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (getTeamMemberBySlug as jest.Mock).mockResolvedValue(mockMember);
    (getTeamMembers as jest.Mock).mockResolvedValue([mockMember]);

    (getStrapiMediaUrl as jest.Mock).mockReturnValue(
      "https://cms.example.com/uploads/john.png",
    );
  });

  describe("generateStaticParams", () => {
    test("returns the empty-content route when no members exist", async () => {
      (getTeamMembers as jest.Mock).mockResolvedValue([]);

      await expect(generateStaticParams()).resolves.toEqual([
        { id: EMPTY_CONTENT_SLUG },
      ]);
    });

    test("uses member slugs or slugified names", async () => {
      (getTeamMembers as jest.Mock).mockResolvedValue([
        mockMember,
        { ...mockMember, name: "Jane Doe", slug: "jane-profile" },
      ]);

      await expect(generateStaticParams()).resolves.toEqual([
        { id: "john-smith" },
        { id: "jane-profile" },
      ]);
    });
  });

  describe("generateMetadata", () => {
    test("returns no-index metadata for the empty-content slug", async () => {
      await expect(
        generateMetadata({
          params: Promise.resolve({ id: EMPTY_CONTENT_SLUG }),
        }),
      ).resolves.toMatchObject({
        title: "Team Member Not Found",
        robots: { index: false, follow: false },
      });

      expect(getTeamMemberBySlug).not.toHaveBeenCalled();
    });

    test("returns no-index metadata when the member is missing", async () => {
      (getTeamMemberBySlug as jest.Mock).mockResolvedValue(null);

      await expect(
        generateMetadata({
          params: Promise.resolve({ id: "missing-member" }),
        }),
      ).resolves.toMatchObject({
        title: "Team Member Not Found",
        robots: { index: false, follow: false },
      });
    });

    test("returns canonical metadata for a found member", async () => {
      await expect(
        generateMetadata({ params: Promise.resolve({ id: "john smith" }) }),
      ).resolves.toMatchObject({
        title: mockMember.name,
        description: mockMember.bio,
        alternates: { canonical: "/team/john%20smith" },
      });
    });
  });

  test("calls notFound for the empty-content member slug", async () => {
    await expect(getTeamMemberDetails(EMPTY_CONTENT_SLUG)).rejects.toThrow(
      "NEXT_NOT_FOUND",
    );

    expect(notFound).toHaveBeenCalledTimes(1);
    expect(getTeamMemberBySlug).not.toHaveBeenCalled();
  });

  test("renders the page with Suspense", () => {
    const page = Page({
      params: Promise.resolve({ id: "1" }),
    });

    expect(page.type).toBe(Suspense);

    expect(page.props.fallback).toBeDefined();
  });

  test("renders the loading fallback", () => {
    const page = Page({
      params: Promise.resolve({ id: "1" }),
    });

    render(page.props.fallback);

    expect(screen.getByText("Loading team member...")).toBeInTheDocument();
  });

  test("fetches team member using route ID", async () => {
    await getTeamMemberDetails();

    expect(getTeamMemberBySlug).toHaveBeenCalledWith("1");
    expect(getTeamMemberBySlug).toHaveBeenCalledTimes(1);
  });

  test("renders team member name and designation", async () => {
    const page = await getTeamMemberDetails();

    render(page);

    expect(
      screen.getByRole("heading", { name: "John Smith" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Senior Developer" }),
    ).toBeInTheDocument();
  });

  test("renders team member biography", async () => {
    const page = await getTeamMemberDetails();

    render(page);

    expect(
      screen.getByText("Experienced software developer."),
    ).toBeInTheDocument();
  });

  test("converts the Strapi profile image URL", async () => {
    const page = await getTeamMemberDetails();

    render(page);

    expect(getStrapiMediaUrl).toHaveBeenCalledWith("/uploads/john.png");

    expect(screen.getByRole("img")).toHaveAttribute(
      "src",
      "https://cms.example.com/uploads/john.png",
    );
  });

  test("renders fallback initial when profile image is missing", async () => {
    const memberWithoutPhoto = {
      ...mockMember,
      photo: null,
    };

    (getTeamMemberBySlug as jest.Mock).mockResolvedValue(memberWithoutPhoto);

    (getStrapiMediaUrl as jest.Mock).mockReturnValue(undefined);

    const page = await getTeamMemberDetails();

    render(page);

    expect(screen.getByText("J")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  test("calls notFound when team member does not exist", async () => {
    (getTeamMemberBySlug as jest.Mock).mockResolvedValue(null);

    await expect(getTeamMemberDetails("999")).rejects.toThrow("NEXT_NOT_FOUND");
  });

  test("renders Back to Team navigation link", async () => {
    const page = await getTeamMemberDetails();

    render(page);

    const links = screen.getAllByRole("link", {
      name: /Back to Team|Meet the rest of our team/,
    });

    expect(links[0]).toHaveAttribute("href", "/team");
  });

  test("renders Get in Touch navigation link", async () => {
    const page = await getTeamMemberDetails();

    render(page);

    expect(screen.getByRole("link", { name: /Get in Touch/ })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  test("renders bottom team navigation link", async () => {
    const page = await getTeamMemberDetails();

    render(page);

    expect(
      screen.getByRole("link", {
        name: /Meet the rest of our team/,
      }),
    ).toHaveAttribute("href", "/team");
  });
});
