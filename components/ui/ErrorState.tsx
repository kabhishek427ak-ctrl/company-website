"use client";

import Button from "@/components/ui/Button";

type ErrorStateProps = {
  message: string;
  reset: () => void;
  as?: "main" | "div";
  className?: string;
};

export default function ErrorState({
  message,
  reset,
  as = "main",
  className = "min-h-screen",
}: ErrorStateProps) {
  const content = (
    <>
      <h1 className="mb-4 text-2xl font-bold">Something went wrong!</h1>
      <p className="mb-4 text-foreground-secondary">{message}</p>
      <Button type="button" onClick={reset}>
        Try Again
      </Button>
    </>
  );

  if (as === "div") {
    return (
      <div
        role="alert"
        className={`flex flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground ${className}`}
      >
        {content}
      </div>
    );
  }

  return (
    <main
      className={`flex flex-col items-center justify-center bg-background px-6 text-center text-foreground ${className}`}
    >
      {content}
    </main>
  );
}
