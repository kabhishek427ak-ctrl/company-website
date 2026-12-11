import { render, screen, fireEvent } from "@testing-library/react";
import BlogError from "@/app/blog/error";

describe("BlogError Component", () => {
  const mockReset = jest.fn();

  const mockError = new Error("Failed to load blog");

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the error heading", () => {
    render(<BlogError error={mockError} reset={mockReset} />);

    expect(
      screen.getByRole("heading", { name: "Something went wrong!" }),
    ).toBeInTheDocument();
  });

  test("renders the error message", () => {
    render(<BlogError error={mockError} reset={mockReset} />);

    expect(
      screen.getByText("We couldn't load the blog page."),
    ).toBeInTheDocument();
  });

  test("renders the Try Again button", () => {
    render(<BlogError error={mockError} reset={mockReset} />);

    expect(
      screen.getByRole("button", { name: "Try Again" }),
    ).toBeInTheDocument();
  });

  test("calls reset when Try Again is clicked", () => {
    render(<BlogError error={mockError} reset={mockReset} />);

    fireEvent.click(screen.getByRole("button", { name: "Try Again" }));

    expect(mockReset).toHaveBeenCalledTimes(1);
  });

  test("does not call reset before clicking the button", () => {
    render(<BlogError error={mockError} reset={mockReset} />);

    expect(mockReset).not.toHaveBeenCalled();
  });
});
