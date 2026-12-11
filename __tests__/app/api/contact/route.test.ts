/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";

describe("Contact API Route", () => {
  const originalStrapiUrl = process.env.STRAPI_URL;

  const validData = {
    name: "Abhishek Kumar",
    email: "abhishek@example.com",
    subject: "Project inquiry",
    message: "I would like to know more about your services.",
  };

  let POST: typeof import("@/app/api/contact/route").POST;

  beforeEach(async () => {
    jest.resetModules();
    process.env.STRAPI_URL = "http://localhost:1337";

    global.fetch = jest.fn();

    const route = await import("@/app/api/contact/route");
    POST = route.POST;
  });

  afterAll(() => {
    if (originalStrapiUrl === undefined) {
      delete process.env.STRAPI_URL;
    } else {
      process.env.STRAPI_URL = originalStrapiUrl;
    }
  });

  async function sendRequest(body: string) {
    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body,
    });

    return POST(request);
  }

  it("returns 201 for valid contact data", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
    });

    const response = await sendRequest(JSON.stringify(validData));
    const result = await response.json();

    expect(response.status).toBe(201);
    expect(result.message).toBe("Your message was submitted successfully.");
  });

  it("sends validated data to Strapi", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
    });

    await sendRequest(JSON.stringify(validData));

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:1337/api/contact-messages",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: expect.any(String),
      }),
    );

    const [, fetchOptions] = (global.fetch as jest.Mock).mock.calls[0];

    expect(JSON.parse(fetchOptions.body)).toEqual({
      data: {
        name: "Abhishek Kumar",
        email: "abhishek@example.com",
        message: "I would like to know more about your services.",
        subject: "Project inquiry",
      },
    });
  });

  it("returns 400 when name is invalid", async () => {
    const response = await sendRequest(
      JSON.stringify({
        ...validData,
        name: "",
      }),
    );

    const result = await response.json();

    expect(response.status).toBe(400);
    expect(result.errors.name).toBeDefined();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 400 when email is invalid", async () => {
    const response = await sendRequest(
      JSON.stringify({
        ...validData,
        email: "invalid-email",
      }),
    );

    const result = await response.json();

    expect(response.status).toBe(400);
    expect(result.errors.email).toBeDefined();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 400 when message is too short", async () => {
    const response = await sendRequest(
      JSON.stringify({
        ...validData,
        message: "Hello",
      }),
    );

    const result = await response.json();

    expect(response.status).toBe(400);
    expect(result.errors.message).toBeDefined();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 400 for a non-object request body", async () => {
    const response = await sendRequest(JSON.stringify(null));

    expect(response.status).toBe(400);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 400 for malformed JSON", async () => {
    const response = await sendRequest("{invalid-json");

    expect(response.status).toBe(400);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 502 when Strapi responds with an error", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Strapi error",
      }),
    });

    const response = await sendRequest(JSON.stringify(validData));
    const result = await response.json();

    expect(response.status).toBe(502);
    expect(result.message).toBe("Unable to submit your message.");
  });

  it("returns 502 when Strapi returns an unreadable error body", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: jest.fn().mockRejectedValue(new Error("Invalid JSON")),
    });

    const response = await sendRequest(JSON.stringify(validData));

    expect(response.status).toBe(502);
  });

  it("returns 500 when STRAPI_URL is missing", async () => {
    delete process.env.STRAPI_URL;

    jest.resetModules();

    const route = await import("@/app/api/contact/route");

    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validData),
    });

    const response = await route.POST(request);
    const result = await response.json();

    expect(response.status).toBe(500);
    expect(result.message).toBe("Something went wrong. Please try again.");
  });
});
