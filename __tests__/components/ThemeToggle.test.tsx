import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useTheme } from "next-themes";
import ThemeToggle from "@/components/ThemeToggle";

jest.mock("next-themes", () => ({
  useTheme: jest.fn(),
}));

const mockSetTheme = jest.fn();

describe("ThemeToggle component", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useTheme as jest.Mock).mockReturnValue({
      theme: "light",
      setTheme: mockSetTheme,
    });
  });

  test("renders the toggle button after mounting", async () => {
    render(<ThemeToggle />);

    expect(
      await screen.findByRole("button", { name: "Switch to dark mode" }),
    ).toBeInTheDocument();
  });

  test("displays Dark Mode when the current theme is light", async () => {
    render(<ThemeToggle />);

    expect(
      await screen.findByRole("button", { name: "Switch to dark mode" }),
    ).toHaveTextContent("Dark Mode");
  });

  test("displays Light Mode when the current theme is dark", async () => {
    (useTheme as jest.Mock).mockReturnValue({
      theme: "dark",
      setTheme: mockSetTheme,
    });

    render(<ThemeToggle />);

    expect(
      await screen.findByRole("button", { name: "Switch to light mode" }),
    ).toHaveTextContent("Light Mode");
  });

  test("switches from light theme to dark theme on click", async () => {
    const user = userEvent.setup();

    render(<ThemeToggle />);

    const button = await screen.findByRole("button", {
      name: "Switch to dark mode",
    });

    await user.click(button);

    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });

  test("switches from dark theme to light theme on click", async () => {
    const user = userEvent.setup();

    (useTheme as jest.Mock).mockReturnValue({
      theme: "dark",
      setTheme: mockSetTheme,
    });

    render(<ThemeToggle />);

    const button = await screen.findByRole("button", {
      name: "Switch to light mode",
    });

    await user.click(button);

    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });

  test("has the correct button type", async () => {
    render(<ThemeToggle />);

    expect(
      await screen.findByRole("button", { name: "Switch to dark mode" }),
    ).toHaveAttribute("type", "button");
  });

  test("has the correct accessible label", async () => {
    render(<ThemeToggle />);

    expect(
      await screen.findByRole("button", { name: "Switch to dark mode" }),
    ).toBeInTheDocument();
  });
});
