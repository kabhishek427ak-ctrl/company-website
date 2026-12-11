/**
 * @jest-environment node
 */

import { NextRequest } from "next/server";

const originalStrapiUrl = process.env.STRAPI_URL;

async function loadPostHandler() {
  jest.resetModules();
  const route = await import("@/app/api/contact/route");
  return route.POST;
}

function createRequest(body: unknown) {
  return new NextRequest("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  let fetchMock: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  const validBody = {
    name: "John Doe",
    email: "john@example.com",
    subject: "Project enquiry",
    message: "I want to build a website.",
  };

  beforeEach(() => {
    jest.clearAllMocks();

    process.env.STRAPI_URL = "https://example-strapi.com";

    fetchMock = jest.spyOn(global, "fetch");
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    fetchMock.mockRestore();
    consoleErrorSpy.mockRestore();

    if (originalStrapiUrl === undefined) {
      delete process.env.STRAPI_URL;
    } else {
      process.env.STRAPI_URL = originalStrapiUrl;
    }
  });

  test("submits contact message successfully", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 201,
    } as Response);

    const POST = await loadPostHandler();
    const request = createRequest(validBody);

    const response = await POST(request);
    const result = await response.json();

    expect(response.status).toBe(201);

    expect(result).toEqual({
      message: "Your message was submitted successfully.",
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  test("sends correct data to Strapi", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 201,
    } as Response);

    const POST = await loadPostHandler();

    await POST(createRequest(validBody));

    expect(fetchMock).toHaveBeenCalledWith(
      "https://example-strapi.com/api/contact-messages",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            name: "John Doe",
            email: "john@example.com",
            message: "I want to build a website.",
            subject: "Project enquiry",
          },
        }),
      },
    );
  });

  test.each([
    ["name", "", "Please fill in all required fields."],
    ["email", "", "Please fill in all required fields."],
    ["message", "", "Please fill in all required fields."],
  ])("returns 400 when %s is missing", async (field, value, message) => {
    fetchMock.mockResolvedValue({ ok: true } as Response);

    const POST = await loadPostHandler();

    const body = {
      ...validBody,
      [field]: value,
    };

    const response = await POST(createRequest(body));
    const result = await response.json();

    expect(response.status).toBe(400);
    expect(result.message).toBe(message);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("rejects whitespace-only required fields", async () => {
    const POST = await loadPostHandler();

    const response = await POST(
      createRequest({
        name: "   ",
        email: "john@example.com",
        message: "Hello",
      }),
    );

    const result = await response.json();

    expect(response.status).toBe(400);
    expect(result.message).toBe("Please fill in all required fields.");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("rejects non-string required fields", async () => {
    const POST = await loadPostHandler();

    const response = await POST(
      createRequest({
        ...validBody,
        name: 123,
      }),
    );

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("rejects invalid email address", async () => {
    const POST = await loadPostHandler();

    const response = await POST(
      createRequest({
        ...validBody,
        email: "invalid-email",
      }),
    );

    const result = await response.json();

    expect(response.status).toBe(400);
    expect(result.message).toBe("Please enter a valid email address.");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("returns 500 when STRAPI_URL is not configured", async () => {
    delete process.env.STRAPI_URL;

    const POST = await loadPostHandler();

    const response = await POST(createRequest(validBody));
    const result = await response.json();

    expect(response.status).toBe(500);
    expect(result.message).toBe("Something went wrong. Please try again.");

    expect(fetchMock).not.toHaveBeenCalled();
    expect(consoleErrorSpy).toHaveBeenCalled();
  });

  test("returns 502 when Strapi rejects the submission", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 400,
      json: jest.fn().mockResolvedValue({
        error: "Validation failed",
      }),
    } as unknown as Response);

    const POST = await loadPostHandler();

    const response = await POST(createRequest(validBody));
    const result = await response.json();

    expect(response.status).toBe(502);
    expect(result.message).toBe("Unable to submit your message.");

    expect(consoleErrorSpy).toHaveBeenCalledWith("Strapi Contact Error:", {
      error: "Validation failed",
    });
  });

  test("returns 500 when Strapi request fails", async () => {
    fetchMock.mockRejectedValue(new Error("Network connection failed"));

    const POST = await loadPostHandler();

    const response = await POST(createRequest(validBody));
    const result = await response.json();

    expect(response.status).toBe(500);
    expect(result.message).toBe("Something went wrong. Please try again.");
    expect(consoleErrorSpy).toHaveBeenCalled();
  });

  test("submits successfully when optional subject is missing", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 201,
    } as Response);

    const POST = await loadPostHandler();

    const body = {
      name: "John Doe",
      email: "john@example.com",
      message: "Hello",
    };

    const response = await POST(createRequest(body));

    expect(response.status).toBe(201);

    const sentBody = JSON.parse(fetchMock.mock.calls[0][1].body);

    expect(sentBody.data.subject).toBe("");
  });

  test("trims whitespace from submitted fields", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 201,
    } as Response);

    const POST = await loadPostHandler();

    await POST(
      createRequest({
        name: "  John Doe  ",
        email: "  john@example.com  ",
        message: "  Hello there  ",
        subject: "  Enquiry  ",
      }),
    );

    const sentBody = JSON.parse(fetchMock.mock.calls[0][1].body);

    expect(sentBody.data).toEqual({
      name: "John Doe",
      email: "john@example.com",
      message: "Hello there",
      subject: "Enquiry",
    });
  });
});
