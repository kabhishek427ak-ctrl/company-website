import type { ContactFormData } from "@/lib/schemas/contactSchema";

type ContactResponse = {
  message: string;
};

export async function submitContact(
  data: ContactFormData,
): Promise<ContactResponse> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = (await response.json()) as ContactResponse;

  if (!response.ok) {
    throw new Error(result.message || "Failed to send message.");
  }

  return result;
}
