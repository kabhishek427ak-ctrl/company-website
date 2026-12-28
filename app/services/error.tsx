"use client";

import ErrorState from "@/components/ui/ErrorState";

export default function ServicesError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <ErrorState
      reset={reset}
      message="We couldn't load the services. Please try again."
    />
  );
}
