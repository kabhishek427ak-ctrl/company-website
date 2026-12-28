"use client";

import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          alignItems: "center",
          background: "#020617",
          color: "#f8fafc",
          display: "flex",
          fontFamily: "system-ui, sans-serif",
          justifyContent: "center",
          minHeight: "100vh",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <main>
          <h1>Something went wrong!</h1>
          <p style={{ color: "#cbd5e1", margin: "16px 0 24px" }}>
            We couldn&apos;t load the application. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              background: "#60a5fa",
              border: 0,
              borderRadius: "8px",
              color: "#0f172a",
              cursor: "pointer",
              fontWeight: 600,
              padding: "12px 20px",
            }}
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
