import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "@/components/ContactForm";

describe("ContactForm Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  // Test 1: Render form fields
  it("should render all form fields", () => {
    render(<ContactForm />);

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Subject")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Send Message" }),
    ).toBeInTheDocument();
  });

  // Test 2: Accept user input
  it("should allow users to enter form details", async () => {
    const user = userEvent.setup();

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.type(screen.getByLabelText("Subject"), "Project enquiry");
    await user.type(screen.getByLabelText("Message"), "I need a website.");

    expect(screen.getByLabelText("Name")).toHaveValue("Alex");
    expect(screen.getByLabelText("Email")).toHaveValue("alex@example.com");
    expect(screen.getByLabelText("Subject")).toHaveValue("Project enquiry");
    expect(screen.getByLabelText("Message")).toHaveValue("I need a website.");
  });

  // Test 3: Required field validation
  it("should prevent submission when required fields are empty", async () => {
    const user = userEvent.setup();

    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(global.fetch).not.toHaveBeenCalled();
  });

  // Test 4: Email validation
  it("should prevent submission with an invalid email", async () => {
    const user = userEvent.setup();

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "invalid-email");
    await user.type(screen.getByLabelText("Message"), "Hello there");

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(global.fetch).not.toHaveBeenCalled();
  });

  // Test 5: Successful submission
  it("should submit the form successfully", async () => {
    const user = userEvent.setup();

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        message: "Message sent successfully!",
      }),
    });

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.type(screen.getByLabelText("Subject"), "Website enquiry");
    await user.type(
      screen.getByLabelText("Message"),
      "I need a company website.",
    );

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        "Message sent successfully!",
      );
    });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Alex",
          email: "alex@example.com",
          subject: "Website enquiry",
          message: "I need a company website.",
        }),
      }),
    );

    // Verify form reset after successful submission.
    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Subject")).toHaveValue("");
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  // Test 6: API error response
  it("should display an error when the API request fails", async () => {
    const user = userEvent.setup();

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: async () => ({
        message: "Unable to send message",
      }),
    });

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello");

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Unable to send message",
    );
  });

  // Test 7: Network error
  it("should display an error when the network request fails", async () => {
    const user = userEvent.setup();

    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new Error("Network error"),
    );

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello");

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Network error",
    );
  });

  // Test 8: Loading state
  it("should disable the submit button while submitting", async () => {
    const user = userEvent.setup();

    let resolveFetch!: (value: unknown) => void;

    (global.fetch as jest.Mock).mockReturnValueOnce(
      new Promise((resolve) => {
        resolveFetch = resolve;
      }),
    );

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello");

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(
      screen.getByRole("button", { name: "Submitting..." }),
    ).toBeDisabled();

    resolveFetch({
      ok: true,
      json: async () => ({
        message: "Message sent successfully!",
      }),
    });

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Send Message" }),
      ).toBeEnabled();
    });
  });
});
