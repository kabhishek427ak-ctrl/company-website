import type { NextRequest } from "next/server";

import { contactSchema } from "@/lib/schemas/contactSchema";

const STRAPI_URL = process.env.STRAPI_URL;

export async function POST(request: NextRequest) {
  try {
    // Parse incoming request
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return Response.json(
        { message: "Invalid request body." },
        { status: 400 },
      );
    }

    // Validate request using shared Zod schema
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

    // Extract validated and trimmed data
    const { name, email, message, subject } = validation.data;

    if (!STRAPI_URL) {
      throw new Error("STRAPI_URL is not configured.");
    }

    // Send validated data to Strapi
    const strapiResponse = await fetch(`${STRAPI_URL}/api/contact-messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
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

    if (!strapiResponse.ok) {
      const errorData = await strapiResponse.json().catch(() => null);

      console.error("Strapi Contact Error:", errorData);

      return Response.json(
        { message: "Unable to submit your message." },
        { status: 502 },
      );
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
