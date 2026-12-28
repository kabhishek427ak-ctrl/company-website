import sitemap from "@/app/sitemap";
import { getBlogs } from "@/lib/services/blogs";
import { getServices } from "@/lib/services/services";
import { getTeamMembers } from "@/lib/services/team";

jest.mock("@/lib/services/blogs", () => ({
  getBlogs: jest.fn(),
}));

jest.mock("@/lib/services/services", () => ({
  getServices: jest.fn(),
}));

jest.mock("@/lib/services/team", () => ({
  getTeamMembers: jest.fn(),
}));

describe("sitemap", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(getBlogs).mockResolvedValue([
      {
        slug: "nextjs-development",
        publishedAt: "2026-12-01T00:00:00.000Z",
      },
    ] as never);
    jest
      .mocked(getServices)
      .mockResolvedValue([{ slug: "web-development" }] as never);
    jest
      .mocked(getTeamMembers)
      .mockResolvedValue([
        { name: "Abhishek Kumar", slug: "abhishek-kumar" },
      ] as never);
  });

  it("includes static and CMS-backed routes", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toEqual(
      expect.arrayContaining([
        "http://localhost:3000/",
        "http://localhost:3000/about",
        "http://localhost:3000/blog",
        "http://localhost:3000/blog/nextjs-development",
        "http://localhost:3000/services/web-development",
        "http://localhost:3000/team/abhishek-kumar",
      ]),
    );
  });
});
