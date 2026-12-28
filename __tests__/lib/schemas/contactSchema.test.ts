import { contactSchema } from "@/lib/schemas/contactSchema";

describe("contactSchema", () => {
  const validData = {
    name: "Abhishek Kumar",
    email: "abhishek@example.com",
    subject: "Project inquiry",
    message: "I would like to know more about your services.",
  };

  it("accepts valid contact data", () => {
    const result = contactSchema.safeParse(validData);

    expect(result.success).toBe(true);
  });

  it("accepts an empty honeypot field", () => {
    const result = contactSchema.safeParse({
      ...validData,
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an empty name", () => {
    const result = contactSchema.safeParse({
      ...validData,
      name: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a name shorter than 2 characters", () => {
    const result = contactSchema.safeParse({
      ...validData,
      name: "A",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a name longer than 80 characters", () => {
    const result = contactSchema.safeParse({
      ...validData,
      name: "A".repeat(81),
    });

    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({
      ...validData,
      email: "invalid-email",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty email", () => {
    const result = contactSchema.safeParse({
      ...validData,
      email: "",
    });

    expect(result.success).toBe(false);
  });

  it("allows an empty subject", () => {
    const result = contactSchema.safeParse({
      ...validData,
      subject: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects a subject longer than 120 characters", () => {
    const result = contactSchema.safeParse({
      ...validData,
      subject: "A".repeat(121),
    });

    expect(result.success).toBe(false);
  });

  it("rejects a message shorter than 10 characters", () => {
    const result = contactSchema.safeParse({
      ...validData,
      message: "Hello",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a message longer than 2000 characters", () => {
    const result = contactSchema.safeParse({
      ...validData,
      message: "A".repeat(2001),
    });

    expect(result.success).toBe(false);
  });

  it("trims whitespace from string fields", () => {
    const result = contactSchema.safeParse({
      name: "  Abhishek Kumar  ",
      email: "  abhishek@example.com  ",
      subject: "  Project inquiry  ",
      message: "  This is a valid contact message.  ",
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.name).toBe("Abhishek Kumar");
      expect(result.data.email).toBe("abhishek@example.com");
      expect(result.data.subject).toBe("Project inquiry");
      expect(result.data.message).toBe("This is a valid contact message.");
    }
  });

  it("rejects a whitespace-only name", () => {
    const result = contactSchema.safeParse({
      ...validData,
      name: "   ",
    });

    expect(result.success).toBe(false);
  });

  it("rejects non-string field values", () => {
    const result = contactSchema.safeParse({
      ...validData,
      name: 123,
    });

    expect(result.success).toBe(false);
  });

  it("rejects null input", () => {
    const result = contactSchema.safeParse(null);

    expect(result.success).toBe(false);
  });
});
