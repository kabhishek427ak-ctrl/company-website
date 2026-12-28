import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export default function PageShell({
  children,
  className = "",
}: PageShellProps) {
  return (
    <main
      className={`min-h-screen bg-background text-foreground ${className}`.trim()}
    >
      {children}
    </main>
  );
}
