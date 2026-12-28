"use client";

import { useState } from "react";
import {
  contactSchema,
  type ContactFormData,
} from "@/lib/schemas/contactSchema";
import { submitContact } from "@/lib/services/contact.client";
import Button from "@/components/ui/Button";

const initialForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialForm);

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    const field = name as keyof ContactFormData;

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    setStatus("");

    const validation = contactSchema.safeParse(form);

    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;

      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        subject: fieldErrors.subject?.[0],
        message: fieldErrors.message?.[0],
      });

      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const result = await submitContact(validation.data);

      setStatus(result.message);
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClassName =
    "mt-1 w-full rounded-lg border border-border bg-surface p-3 text-foreground outline-none transition placeholder:text-foreground-muted focus:border-primary focus:ring-2 focus:ring-ring/30";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-xl space-y-5"
    >
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-semibold text-foreground"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClassName}
          placeholder="Your name"
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-danger">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-foreground"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClassName}
          placeholder="Your email"
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-danger">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-semibold text-foreground"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={inputClassName}
          placeholder="Subject"
        />
        {errors.subject && (
          <p id="subject-error" className="mt-1 text-sm text-danger">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-foreground"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClassName}
          placeholder="Write your message..."
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-danger">
            {errors.message}
          </p>
        )}
      </div>

      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        size="lg"
        className="disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Send Message"}
      </Button>

      {status && (
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-foreground-secondary"
        >
          {status}
        </p>
      )}
    </form>
  );
}
