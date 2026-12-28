"use client";

import { useEffect } from "react";

import ErrorState from "@/components/ui/ErrorState";

type AppErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AppError({ error, reset }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      message="We couldn't load this page. Please try again."
      reset={reset}
    />
  );
}
