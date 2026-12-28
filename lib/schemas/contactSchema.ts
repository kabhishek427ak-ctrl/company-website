import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(80, "Name cannot exceed 80 characters"),

  email: z.string().trim().email("Please enter a valid email address"),

  subject: z.string().trim().max(120, "Subject cannot exceed 120 characters"),

  message: z
    .string()
    .trim()
    .min(10, "Message must contain at least 10 characters")
    .max(2000, "Message cannot exceed 2000 characters"),

  // This field is intentionally hidden from users and is handled as a
  // honeypot by the contact route.
  website: z.string().trim().max(200).optional().default(""),
});

export type ContactFormData = z.infer<typeof contactSchema>;
