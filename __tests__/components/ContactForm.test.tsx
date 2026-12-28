const mockFetch = jest.fn();

beforeEach(() => {
  global.fetch = mockFetch;
  mockFetch.mockReset();
});

import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import ContactForm from "@/components/ContactForm";

describe("ContactForm", () => {
  const validForm = {
    name: "Abhishek Kumar",
    email: "abhishek@example.com",
    subject: "Project inquiry",
    message: "I would like to know more about your services.",
    website: "",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  function fillForm() {
    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: validForm.name },
    });

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: validForm.email },
    });

    fireEvent.change(screen.getByLabelText("Subject"), {
      target: { value: validForm.subject },
    });

    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: validForm.message },
    });
  }

  it("renders all form fields", () => {
    render(<ContactForm />);

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Subject")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
    expect(screen.getByLabelText("Website")).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Send Message" }),
    ).toBeInTheDocument();
  });

  it("shows validation errors when submitting an empty form", () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    expect(
      screen.getByText("Name must contain at least 2 characters"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Please enter a valid email address"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Message must contain at least 10 characters"),
    ).toBeInTheDocument();

    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("shows an error for an invalid email", () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: validForm.name },
    });

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "invalid-email" },
    });

    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: validForm.message },
    });

    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    expect(
      screen.getByText("Please enter a valid email address"),
    ).toBeInTheDocument();
  });

  it("clears a field error when the user edits that field", () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    expect(
      screen.getByText("Please enter a valid email address"),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: validForm.email },
    });

    expect(
      screen.queryByText("Please enter a valid email address"),
    ).not.toBeInTheDocument();
  });

  it("submits valid data successfully", async () => {
    const mockFetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        message: "Your message was submitted successfully.",
      }),
    });

    global.fetch = mockFetch;

    render(<ContactForm />);

    fillForm();

    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        "/api/contact",
        expect.objectContaining({
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(validForm),
        }),
      );
    });

    expect(
      await screen.findByText("Your message was submitted successfully."),
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("shows an API error when submission fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        message: "Unable to submit your message.",
      }),
    });

    render(<ContactForm />);

    fillForm();

    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    expect(
      await screen.findByText("Unable to submit your message."),
    ).toBeInTheDocument();
  });

  it("shows a generic error when fetch throws", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("Network error"));

    render(<ContactForm />);

    fillForm();

    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    expect(await screen.findByText("Network error")).toBeInTheDocument();
  });
});
