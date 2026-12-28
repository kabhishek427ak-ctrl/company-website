/**
 * @jest-environment node
 */

import { NextRequest } from "next/server";

jest.mock("@/lib/rate-limit", () => ({
  checkContactRateLimit: jest.fn(),
}));

describe("Contact API Route", () => {
  const originalStrapiUrl = process.env.STRAPI_URL;
  const originalStrapiToken = process.env.STRAPI_API_TOKEN;
  const originalSiteUrl = process.env.SITE_URL;
  const originalAllowedOrigins = process.env.ALLOWED_ORIGINS;

  const allowedOrigin = "http://localhost:3000";
  const clientIp = "203.0.113.10";

  const validData = {
    name: "Abhishek Kumar",
    email: "abhishek@example.com",
    subject: "Project inquiry",
    message: "I would like to know more about your services.",
  };

  let POST: typeof import("@/app/api/contact/route").POST;
  let mockCheckContactRateLimit: jest.Mock;

  beforeEach(async () => {
    jest.resetModules();

    process.env.STRAPI_URL = "http://localhost:1337";
    process.env.STRAPI_API_TOKEN = "test-strapi-token";
    process.env.SITE_URL = allowedOrigin;
    delete process.env.ALLOWED_ORIGINS;

    global.fetch = jest.fn();

    const rateLimitModule = await import("@/lib/rate-limit");

    mockCheckContactRateLimit =
      rateLimitModule.checkContactRateLimit as jest.Mock;

    mockCheckContactRateLimit.mockReset();
    mockCheckContactRateLimit.mockResolvedValue({
      success: true,
      limit: 5,
      remaining: 4,
      reset: Date.now() + 10 * 60 * 1000,
    });

    const route = await import("@/app/api/contact/route");
    POST = route.POST;
  });

  afterAll(() => {
    if (originalStrapiUrl === undefined) {
      delete process.env.STRAPI_URL;
    } else {
      process.env.STRAPI_URL = originalStrapiUrl;
    }

    if (originalStrapiToken === undefined) {
      delete process.env.STRAPI_API_TOKEN;
    } else {
      process.env.STRAPI_API_TOKEN = originalStrapiToken;
    }

    if (originalSiteUrl === undefined) {
      delete process.env.SITE_URL;
    } else {
      process.env.SITE_URL = originalSiteUrl;
    }

    if (originalAllowedOrigins === undefined) {
      delete process.env.ALLOWED_ORIGINS;
    } else {
      process.env.ALLOWED_ORIGINS = originalAllowedOrigins;
    }

    jest.restoreAllMocks();
  });

  async function sendRequest(
    body: string,
    origin: string | null = allowedOrigin,
  ) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "x-real-ip": clientIp,
    };

    if (origin !== null) {
      headers.Origin = origin;
    }

    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers,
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
          Authorization: "Bearer test-strapi-token",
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

  it("checks the rate limit using the client IP", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
    });

    const response = await sendRequest(JSON.stringify(validData));

    expect(response.status).toBe(201);
    expect(mockCheckContactRateLimit).toHaveBeenCalledWith(clientIp);
  });

  it("returns 429 when the rate limit is exceeded", async () => {
    mockCheckContactRateLimit.mockResolvedValue({
      success: false,
      limit: 5,
      remaining: 0,
      reset: Date.now() + 60_000,
    });

    const response = await sendRequest(JSON.stringify(validData));
    const result = await response.json();

    expect(response.status).toBe(429);
    expect(result.message).toBe("Too many requests. Please try again later.");
    expect(response.headers.get("Retry-After")).toBeDefined();
    expect(response.headers.get("X-RateLimit-Limit")).toBe("5");
    expect(response.headers.get("X-RateLimit-Remaining")).toBe("0");
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("silently accepts honeypot submissions without contacting Strapi", async () => {
    const response = await sendRequest(
      JSON.stringify({ ...validData, website: "https://bot.example" }),
    );
    const result = await response.json();

    expect(response.status).toBe(201);
    expect(result.message).toBe("Your message was submitted successfully.");
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("handles honeypot submissions before validating the visible fields", async () => {
    const response = await sendRequest(
      JSON.stringify({ website: "https://bot.example" }),
    );
    const result = await response.json();

    expect(response.status).toBe(201);
    expect(result.message).toBe("Your message was submitted successfully.");
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 503 when the server-only Strapi token is missing", async () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    delete process.env.STRAPI_API_TOKEN;

    const response = await sendRequest(JSON.stringify(validData));
    const result = await response.json();

    expect(response.status).toBe(503);
    expect(result.message).toBe(
      "The contact service is temporarily unavailable.",
    );
    expect(global.fetch).not.toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });

  it("returns 503 when Redis is unavailable", async () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    mockCheckContactRateLimit.mockRejectedValue(
      new Error("Redis connection failed"),
    );

    const response = await sendRequest(JSON.stringify(validData));
    const result = await response.json();

    expect(response.status).toBe(503);
    expect(result.message).toBe("Rate limiting is temporarily unavailable.");
    expect(global.fetch).not.toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });

  it("returns 503 when the client IP cannot be determined", async () => {
    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: allowedOrigin,
      },
      body: JSON.stringify(validData),
    });

    const response = await POST(request);
    const result = await response.json();

    expect(response.status).toBe(503);
    expect(result.message).toBe("Rate limiting is temporarily unavailable.");
    expect(mockCheckContactRateLimit).not.toHaveBeenCalled();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 403 for an unauthorized origin", async () => {
    const response = await sendRequest(
      JSON.stringify(validData),
      "https://malicious-example.com",
    );

    const result = await response.json();

    expect(response.status).toBe(403);
    expect(result.message).toBe("Forbidden request origin.");
    expect(mockCheckContactRateLimit).not.toHaveBeenCalled();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 403 when the origin header is missing", async () => {
    const response = await sendRequest(JSON.stringify(validData), null);

    const result = await response.json();

    expect(response.status).toBe(403);
    expect(result.message).toBe("Forbidden request origin.");
    expect(mockCheckContactRateLimit).not.toHaveBeenCalled();
    expect(global.fetch).not.toHaveBeenCalled();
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

  it("returns 502 without logging sensitive contact information", async () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const jsonMock = jest.fn().mockResolvedValue({
      error: {
        message: "Validation failed",
        details: {
          email: validData.email,
          message: validData.message,
        },
      },
    });

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 400,
      statusText: "Bad Request",
      json: jsonMock,
    });

    const response = await sendRequest(JSON.stringify(validData));
    const result = await response.json();

    expect(response.status).toBe(502);
    expect(result.message).toBe("Unable to submit your message.");

    expect(consoleErrorSpy).toHaveBeenCalledWith("Strapi Contact API failed:", {
      status: 400,
      statusText: "Bad Request",
    });

    const loggedData = JSON.stringify(consoleErrorSpy.mock.calls);

    expect(loggedData).not.toContain(validData.email);
    expect(loggedData).not.toContain(validData.message);

    expect(jsonMock).not.toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });

  it("returns 503 when STRAPI_URL is missing", async () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    delete process.env.STRAPI_URL;

    jest.resetModules();

    const rateLimitModule = await import("@/lib/rate-limit");
    (rateLimitModule.checkContactRateLimit as jest.Mock).mockResolvedValue({
      success: true,
      limit: 5,
      remaining: 4,
      reset: Date.now() + 10 * 60 * 1000,
    });

    const route = await import("@/app/api/contact/route");

    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: allowedOrigin,
        "x-real-ip": clientIp,
      },
      body: JSON.stringify(validData),
    });

    const response = await route.POST(request);
    const result = await response.json();

    expect(response.status).toBe(503);
    expect(result.message).toBe(
      "The contact service is temporarily unavailable.",
    );

    consoleErrorSpy.mockRestore();
  });

  it("returns 503 when the Strapi request is unavailable", async () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    (global.fetch as jest.Mock).mockRejectedValue(new Error("Network failure"));

    const response = await sendRequest(JSON.stringify(validData));
    const result = await response.json();

    expect(response.status).toBe(503);
    expect(result.message).toBe(
      "The contact service is temporarily unavailable.",
    );

    consoleErrorSpy.mockRestore();
  });
});
