import { render, screen } from "@testing-library/react";
import NotFound from "@/app/team/not-found";

describe("Team Member Not Found Component", () => {
  test("renders the not found heading", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", {
        name: "Team Member Not Found",
      }),
    ).toBeInTheDocument();
  });

  test("renders the error description", () => {
    render(<NotFound />);

    expect(
      screen.getByText("We couldn't find this team member."),
    ).toBeInTheDocument();
  });

  test("renders Back to Team link", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("link", { name: "Back to Team" }),
    ).toBeInTheDocument();
  });

  test("navigates to the team listing page", () => {
    render(<NotFound />);

    expect(screen.getByRole("link", { name: "Back to Team" })).toHaveAttribute(
      "href",
      "/team",
    );
  });

  test("applies the expected container styling", () => {
    const { container } = render(<NotFound />);

    expect(container.firstChild).toHaveClass(
      "min-h-[60vh]",
      "flex",
      "flex-col",
      "justify-center",
      "items-center",
    );
  });

  test("renders exactly one h1 heading", () => {
    render(<NotFound />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});
