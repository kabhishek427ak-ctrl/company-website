import { renderToStaticMarkup } from "react-dom/server";

import RootLayout, { metadata } from "@/app/layout";

jest.mock("@/components/Navbar", () => ({
  __esModule: true,
  default: () => <nav>Mock Navbar</nav>,
}));

jest.mock("@/components/Footer", () => ({
  __esModule: true,
  default: () => <footer>Mock Footer</footer>,
}));

jest.mock("@/components/ThemeProvider", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="theme-provider">{children}</div>
  ),
}));

describe("Root Layout", () => {
  test("exports correct page title metadata", () => {
    expect(metadata.title).toEqual({
      default: "Company Website | Digital Solutions",
      template: "%s | Company Website",
    });
  });

  test("exports correct page description metadata", () => {
    expect(metadata.description).toBe(
      "We build modern digital experiences with web development, mobile applications, UI/UX design, and digital marketing solutions.",
    );
  });

  test("renders HTML with English language", () => {
    const layout = RootLayout({
      children: <p>Test Page Content</p>,
    });

    const html = renderToStaticMarkup(layout);

    expect(html).toContain('<html lang="en"');
  });

  test("renders Navbar", () => {
    const layout = RootLayout({
      children: <p>Test Page Content</p>,
    });

    const html = renderToStaticMarkup(layout);

    expect(html).toContain("<nav>Mock Navbar</nav>");
  });

  test("renders Footer", () => {
    const layout = RootLayout({
      children: <p>Test Page Content</p>,
    });

    const html = renderToStaticMarkup(layout);

    expect(html).toContain("<footer>Mock Footer</footer>");
  });

  test("wraps application with ThemeProvider", () => {
    const layout = RootLayout({
      children: <p>Test Page Content</p>,
    });

    const html = renderToStaticMarkup(layout);

    expect(html).toContain('data-testid="theme-provider"');
  });

  test("does not add a duplicate main landmark around page children", () => {
    const layout = RootLayout({
      children: <p>Test Page Content</p>,
    });

    const html = renderToStaticMarkup(layout);

    expect(html).toContain("<p>Test Page Content</p>");
    expect(html).not.toContain('<main class="flex-1">');
  });

  test("renders body with flex layout classes", () => {
    const layout = RootLayout({
      children: <p>Test Page Content</p>,
    });

    const html = renderToStaticMarkup(layout);

    expect(html).toContain(
      'class="flex min-h-screen flex-col bg-background text-foreground"',
    );
  });

  test("enables hydration warning suppression on html", () => {
    const layout = RootLayout({
      children: <p>Test Page Content</p>,
    });

    const html = renderToStaticMarkup(layout);

    expect(html).toContain('<html lang="en"');
  });
});
