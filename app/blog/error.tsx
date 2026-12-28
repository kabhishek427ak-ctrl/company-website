"use client";

import ErrorState from "@/components/ui/ErrorState";

export default function BlogError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      as="div"
      reset={reset}
      message="We couldn't load the blog page."
      className="min-h-[50vh]"
    />
  );
}
