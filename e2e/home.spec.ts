import { expect, test } from "@playwright/test";

test("renders the homepage with seeded CMS content and accessible landmarks", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /we build digital experiences that move businesses forward/i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByText("Seeded service description")).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Seeded article" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /read more/i })).toBeVisible();
});
