import type { NextRequest } from "next/server";

import { contactSchema } from "@/lib/schemas/contactSchema";
import { checkContactRateLimit } from "@/lib/services/contact";
import {
  StrapiConfigurationError,
  StrapiUnavailableError,
  StrapiUpstreamError,
  fetchStrapiRequest,
} from "@/lib/strapi/client";

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) {
    return false;
  }

  const allowedOrigins = [
    process.env.SITE_URL,
    ...(process.env.ALLOWED_ORIGINS ?? "").split(","),
  ]
    .filter((value): value is string => Boolean(value?.trim()))
    .map((value) => {
      try {
        return new URL(value.trim()).origin;
      } catch {
        return null;
      }
    })
    .filter((value): value is string => value !== null);

  return allowedOrigins.includes(origin);
}

function getClientIp(request: NextRequest): string | null {
  // Vercel provides this header for the connecting client.
  const realIp = request.headers.get("x-real-ip")?.trim();

  if (realIp) {
    return realIp;
  }

  // Local development fallback only.
  if (process.env.NODE_ENV === "development") {
    return "127.0.0.1";
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    // Step 1: Validate request origin
    const origin = request.headers.get("origin");

    if (!isAllowedOrigin(origin)) {
      return Response.json(
        { message: "Forbidden request origin." },
        { status: 403 },
      );
    }

    // Step 2: Apply Redis rate limiting
    const clientIp = getClientIp(request);

    if (!clientIp) {
      return Response.json(
        { message: "Rate limiting is temporarily unavailable." },
        { status: 503 },
      );
    }

    let rateLimit;

    try {
      rateLimit = await checkContactRateLimit(clientIp);
    } catch (error) {
      console.error("Contact rate limiter unavailable:", error);

      return Response.json(
        { message: "Rate limiting is temporarily unavailable." },
        { status: 503 },
      );
    }

    if (!rateLimit.success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((rateLimit.reset - Date.now()) / 1000),
      );

      return Response.json(
        { message: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
            "X-RateLimit-Limit": String(rateLimit.limit),
            "X-RateLimit-Remaining": String(rateLimit.remaining),
          },
        },
      );
    }

    // Step 3: Parse incoming request
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return Response.json(
        { message: "Invalid request body." },
        { status: 400 },
      );
    }

    if (isHoneypotFilled(body)) {
      return Response.json(
        { message: "Your message was submitted successfully." },
        { status: 201 },
      );
    }

    // Step 4: Validate request using shared Zod schema
    const validation = contactSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        {
          message: "Please check the submitted fields.",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const strapiToken = process.env.STRAPI_API_TOKEN?.trim();

    if (!strapiToken) {
      console.error("Strapi API token is not configured.");

      return Response.json(
        { message: "The contact service is temporarily unavailable." },
        { status: 503 },
      );
    }

    // Step 5: Extract validated data
    const { name, email, message, subject } = validation.data;

    // Step 6: Send validated data to Strapi
    try {
      await fetchStrapiRequest("/api/contact-messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${strapiToken}`,
        },
        body: JSON.stringify({
          data: {
            name,
            email,
            message,
            subject,
          },
        }),
      });
    } catch (error) {
      if (
        error instanceof StrapiConfigurationError ||
        errorIsNamed(error, "StrapiConfigurationError")
      ) {
        console.error(
          "Strapi configuration unavailable:",
          getErrorMessage(error),
        );

        return Response.json(
          { message: "The contact service is temporarily unavailable." },
          { status: 503 },
        );
      }

      if (
        error instanceof StrapiUnavailableError ||
        errorIsNamed(error, "StrapiUnavailableError")
      ) {
        console.error(
          "Strapi contact service unavailable:",
          getErrorMessage(error),
        );

        return Response.json(
          { message: "The contact service is temporarily unavailable." },
          { status: 503 },
        );
      }

      if (
        error instanceof StrapiUpstreamError ||
        errorIsNamed(error, "StrapiUpstreamError")
      ) {
        console.error("Strapi Contact API failed:", {
          status:
            error instanceof StrapiUpstreamError ? error.status : undefined,
          statusText:
            error instanceof StrapiUpstreamError ? error.statusText : undefined,
        });

        return Response.json(
          { message: "Unable to submit your message." },
          { status: 502 },
        );
      }

      throw error;
    }

    return Response.json(
      { message: "Your message was submitted successfully." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact API Error:", error);

    return Response.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}

function errorIsNamed(error: unknown, name: string): boolean {
  return error instanceof Error && error.name === name;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function isHoneypotFilled(body: unknown): boolean {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return false;
  }

  const website = (body as { website?: unknown }).website;

  return typeof website === "string" && website.trim().length > 0;
}
