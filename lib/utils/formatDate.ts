export function formatDate(
  value: string | null,
  fallback = "Date unavailable",
): string {
  if (!value) return fallback;

  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
