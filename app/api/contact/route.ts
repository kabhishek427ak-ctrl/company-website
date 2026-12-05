import { NextRequest } from "next/server";

const STRAPI_URL = process.env.STRAPI_URL;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, message, subject } = body;

    // Basic validation
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return Response.json(
        { message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return Response.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!STRAPI_URL) {
      throw new Error("STRAPI_URL is not configured.");
    }

    // Send data to Strapi
    const strapiResponse = await fetch(
      `${STRAPI_URL}/api/contact-messages`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            subject:
              typeof subject === "string" ? subject.trim() : "",
          },
        }),
      }
    );

    if (!strapiResponse.ok) {
      const errorData = await strapiResponse.json();
      console.error("Strapi Contact Error:", errorData);

      return Response.json(
        { message: "Unable to submit your message." },
        { status: 502 }
      );
    }

    return Response.json(
      { message: "Your message was submitted successfully." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);

    return Response.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}