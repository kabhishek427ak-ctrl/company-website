import { render, screen, fireEvent } from "@testing-library/react";
import ServicesError from "@/app/services/error";

describe("Services Error Component", () => {
  const mockReset = jest.fn();

  const mockError = new Error("Failed to load services");

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the error heading", () => {
    render(<ServicesError error={mockError} reset={mockReset} />);

    expect(
      screen.getByRole("heading", {
        name: "Something went wrong!",
      }),
    ).toBeInTheDocument();
  });

  test("displays the error message", () => {
    render(<ServicesError error={mockError} reset={mockReset} />);

    expect(
      screen.getByText("We couldn't load the services. Please try again."),
    ).toBeInTheDocument();
  });

  test("renders the Try Again button", () => {
    render(<ServicesError error={mockError} reset={mockReset} />);

    expect(
      screen.getByRole("button", {
        name: "Try Again",
      }),
    ).toBeInTheDocument();
  });

  test("calls reset when Try Again is clicked", () => {
    render(<ServicesError error={mockError} reset={mockReset} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Try Again",
      }),
    );

    expect(mockReset).toHaveBeenCalledTimes(1);
  });

  test("does not call reset before clicking", () => {
    render(<ServicesError error={mockError} reset={mockReset} />);

    expect(mockReset).not.toHaveBeenCalled();
  });

  test("renders the full-screen error container", () => {
    const { container } = render(
      <ServicesError error={mockError} reset={mockReset} />,
    );

    expect(container.firstChild).toHaveClass(
      "flex",
      "flex-col",
      "items-center",
      "justify-center",
      "min-h-screen",
    );
  });
});
