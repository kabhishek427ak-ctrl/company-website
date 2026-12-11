import { render, screen } from "@testing-library/react";
import ThemeProvider from "@/components/ThemeProvider";

type MockThemeProviderProps = React.PropsWithChildren<{
  attribute?: string;
  defaultTheme?: string;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
}>;

jest.mock("next-themes", () => ({
  ThemeProvider: ({ children, ...props }: MockThemeProviderProps) => (
    <div
      data-testid="next-themes-provider"
      data-attribute={props.attribute}
      data-default-theme={props.defaultTheme}
      data-enable-system={String(props.enableSystem)}
      data-disable-transition={String(props.disableTransitionOnChange)}
    >
      {children}
    </div>
  ),
}));

describe("ThemeProvider component", () => {
  test("renders children inside the theme provider", () => {
    render(
      <ThemeProvider>
        <p>Test content</p>
      </ThemeProvider>,
    );

    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  test("uses class attribute for theme switching", () => {
    render(<ThemeProvider>Content</ThemeProvider>);

    expect(screen.getByTestId("next-themes-provider")).toHaveAttribute(
      "data-attribute",
      "class",
    );
  });

  test("sets system as the default theme", () => {
    render(<ThemeProvider>Content</ThemeProvider>);

    expect(screen.getByTestId("next-themes-provider")).toHaveAttribute(
      "data-default-theme",
      "system",
    );
  });

  test("enables system theme detection", () => {
    render(<ThemeProvider>Content</ThemeProvider>);

    expect(screen.getByTestId("next-themes-provider")).toHaveAttribute(
      "data-enable-system",
      "true",
    );
  });

  test("disables transitions when changing themes", () => {
    render(<ThemeProvider>Content</ThemeProvider>);

    expect(screen.getByTestId("next-themes-provider")).toHaveAttribute(
      "data-disable-transition",
      "true",
    );
  });
});
