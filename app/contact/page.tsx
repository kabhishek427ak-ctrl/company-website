import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact our team to discuss your next digital project.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground">
      <h1 className="mb-4 text-center text-4xl font-bold text-foreground">
        Contact Us
      </h1>

      <p className="mb-10 text-center text-foreground-secondary">
        Have a question? Send us a message.
      </p>

      <ContactForm />
    </main>
  );
}
