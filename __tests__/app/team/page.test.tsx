import { render, screen, within } from "@testing-library/react";

import TeamPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/team/page";

import { getTeamMembers } from "@/lib/services/team";
import { getStrapiMediaUrl } from "@/lib/services/media";

jest.mock("@/lib/services/team", () => ({
  getTeamMembers: jest.fn(),
}));

jest.mock("@/lib/services/media", () => ({
  getStrapiMediaUrl: jest.fn(),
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

const mockMembers = [
  {
    id: 1,
    documentId: "member-001",
    name: "John Smith",
    designation: "Senior Developer",
    bio: "Experienced software developer.",
    photo: {
      url: "/uploads/john.png",
      alternativeText: "John Smith profile",
    },
  },
  {
    id: 2,
    documentId: "member-002",
    name: "Jane Doe",
    designation: "UI/UX Designer",
    bio: "Creative user interface designer.",
    photo: null,
  },
];

describe("Team Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (getTeamMembers as jest.Mock).mockResolvedValue(mockMembers);

    (getStrapiMediaUrl as jest.Mock).mockImplementation((url?: string) =>
      url ? "https://cms.example.com" + url : undefined,
    );
  });

  test("exports canonical SEO metadata", () => {
    expect(generateMetadata()).toMatchObject({
      title: "Our Team",
      alternates: { canonical: "/team" },
    });
  });

  test("generates profile params from member slugs or names", async () => {
    (getTeamMembers as jest.Mock).mockResolvedValue([
      ...mockMembers,
      { ...mockMembers[0], slug: "custom-profile" },
    ]);

    await expect(generateStaticParams()).resolves.toEqual([
      { id: "john-smith" },
      { id: "jane-doe" },
      { id: "custom-profile" },
    ]);
  });

  test("renders the main heading", async () => {
    const page = await TeamPage();

    render(page);

    expect(
      screen.getByRole("heading", { name: /Meet Our Team/i }),
    ).toBeInTheDocument();
  });

  test("renders the hero description", async () => {
    const page = await TeamPage();

    render(page);

    expect(screen.getByText(/Great ideas become reality/i)).toBeInTheDocument();
  });

  test("calls getTeamMembers to fetch data", async () => {
    const page = await TeamPage();

    render(page);

    expect(getTeamMembers).toHaveBeenCalledTimes(1);
  });

  test("renders empty state when no members exist", async () => {
    (getTeamMembers as jest.Mock).mockResolvedValue([]);

    const page = await TeamPage();

    render(page);

    expect(
      screen.getByRole("heading", { name: "No Team Members Yet" }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Our team profiles will appear here soon."),
    ).toBeInTheDocument();

    expect(screen.queryByText("View Profile")).not.toBeInTheDocument();
  });

  test("renders all team members", async () => {
    const page = await TeamPage();

    render(page);

    expect(screen.getByText("John Smith")).toBeInTheDocument();
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();

    expect(screen.getAllByText("View Profile")).toHaveLength(2);
  });

  test("renders member designations and biographies", async () => {
    const page = await TeamPage();

    render(page);

    expect(screen.getByText("Senior Developer")).toBeInTheDocument();
    expect(screen.getByText("UI/UX Designer")).toBeInTheDocument();

    expect(
      screen.getByText("Experienced software developer."),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Creative user interface designer."),
    ).toBeInTheDocument();
  });

  test("generates readable profile links from member names", async () => {
    const page = await TeamPage();

    render(page);

    const johnCard = screen.getByRole("link", {
      name: /John Smith/,
    });

    const janeCard = screen.getByRole("link", {
      name: /Jane Doe/,
    });

    expect(johnCard).toHaveAttribute("href", "/team/john-smith");
    expect(janeCard).toHaveAttribute("href", "/team/jane-doe");
  });

  test("converts Strapi profile image URL", async () => {
    const page = await TeamPage();

    render(page);

    expect(getStrapiMediaUrl).toHaveBeenCalledWith("/uploads/john.png");

    expect(
      screen.getByRole("img", {
        name: "John Smith profile",
      }),
    ).toHaveAttribute("src", "https://cms.example.com/uploads/john.png");
  });

  test("renders fallback icon when member has no photo", async () => {
    const page = await TeamPage();

    render(page);

    const janeCard = screen.getByRole("link", {
      name: /Jane Doe/,
    });

    expect(
      within(janeCard).getByRole("img", {
        name: "Team member placeholder",
      }),
    ).toBeInTheDocument();
  });

  test("renders contact CTA and correct destination", async () => {
    const page = await TeamPage();

    render(page);

    expect(
      screen.getByRole("heading", {
        name: "Want to work with us?",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: /Contact Our Team/,
      }),
    ).toHaveAttribute("href", "/contact");
  });
});
