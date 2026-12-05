"use client";

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-bold">
        Something went wrong!
      </h2>

      <p className="text-gray-600">
        We couldn't load the blog page.
      </p>

      <button
        onClick={() => reset()}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Try Again
      </button>
    </div>
  );
}