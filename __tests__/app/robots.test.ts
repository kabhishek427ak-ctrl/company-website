import robots from "@/app/robots";

describe("robots", () => {
  it("allows public pages and points crawlers to the sitemap", () => {
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      sitemap: "http://localhost:3000/sitemap.xml",
    });
  });
});
