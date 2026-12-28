import { fireEvent, render, screen } from "@testing-library/react";

import AppError from "@/app/error";

describe("App Error Boundary", () => {
  test("renders the shared error state", () => {
    render(<AppError error={new Error("Page failed")} reset={jest.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Something went wrong!" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("We couldn't load this page. Please try again."),
    ).toBeInTheDocument();
  });

  test("retries the failed route", () => {
    const reset = jest.fn();

    render(<AppError error={new Error("Page failed")} reset={reset} />);
    fireEvent.click(screen.getByRole("button", { name: "Try Again" }));

    expect(reset).toHaveBeenCalledTimes(1);
  });
});
