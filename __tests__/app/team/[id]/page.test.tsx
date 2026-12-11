import { render, screen } from "@testing-library/react";

import Page, { TeamMemberDetails } from "@/app/team/[id]/page";

import { getTeamMemberById, getStrapiMediaUrl } from "@/lib/strapi";

import { Suspense } from "react";

jest.mock("@/lib/strapi", () => ({
  getTeamMemberById: jest.fn(),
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
    const { fill, unoptimized, sizes, ...imageProps } = props;
    return <img {...imageProps} />;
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

describe("Team Member Detail Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (getTeamMemberById as jest.Mock).mockResolvedValue(mockMember);

    (getStrapiMediaUrl as jest.Mock).mockReturnValue(
      "https://cms.example.com/uploads/john.png",
    );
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
    await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

    expect(getTeamMemberById).toHaveBeenCalledWith("1");
    expect(getTeamMemberById).toHaveBeenCalledTimes(1);
  });

  test("renders team member name and designation", async () => {
    const page = await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

    render(page);

    expect(
      screen.getByRole("heading", { name: "John Smith" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Senior Developer" }),
    ).toBeInTheDocument();
  });

  test("renders team member biography", async () => {
    const page = await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

    render(page);

    expect(
      screen.getByText("Experienced software developer."),
    ).toBeInTheDocument();
  });

  test("converts the Strapi profile image URL", async () => {
    const page = await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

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

    (getTeamMemberById as jest.Mock).mockResolvedValue(memberWithoutPhoto);

    (getStrapiMediaUrl as jest.Mock).mockReturnValue(undefined);

    const page = await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

    render(page);

    expect(screen.getByText("J")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  test("calls notFound when team member does not exist", async () => {
    (getTeamMemberById as jest.Mock).mockResolvedValue(null);

    await expect(
      TeamMemberDetails({
        params: Promise.resolve({ id: "999" }),
      }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  test("renders Back to Team navigation link", async () => {
    const page = await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

    render(page);

    const links = screen.getAllByRole("link", {
      name: /Back to Team|Meet the rest of our team/,
    });

    expect(links[0]).toHaveAttribute("href", "/team");
  });

  test("renders Get in Touch navigation link", async () => {
    const page = await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

    render(page);

    expect(screen.getByRole("link", { name: /Get in Touch/ })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  test("renders bottom team navigation link", async () => {
    const page = await TeamMemberDetails({
      params: Promise.resolve({ id: "1" }),
    });

    render(page);

    expect(
      screen.getByRole("link", {
        name: /Meet the rest of our team/,
      }),
    ).toHaveAttribute("href", "/team");
  });
});
