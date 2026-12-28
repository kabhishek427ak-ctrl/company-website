import { fireEvent, render, screen } from "@testing-library/react";

import GlobalError from "@/app/global-error";

describe("Global Error Boundary", () => {
  test("renders its own document and recovery action", () => {
    const reset = jest.fn();

    render(<GlobalError error={new Error("Global failure")} reset={reset} />);

    expect(
      screen.getByRole("heading", { name: "Something went wrong!" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try Again" }));
    expect(reset).toHaveBeenCalledTimes(1);
  });
});
