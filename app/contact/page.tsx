import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="px-6 py-16">
      <h1 className="text-4xl font-bold text-center mb-4">
        Contact Us
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Have a question? Send us a message.
      </p>

      <ContactForm />
    </main>
  );
}