"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import Icon from "@/components/ui/Icon";

const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-muted text-foreground shadow-sm transition-colors duration-200 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
    >
      <Icon name={isDark ? "sun" : "moon"} className="h-4 w-4" />
      <span className="sr-only">{isDark ? "Light Mode" : "Dark Mode"}</span>
    </button>
  );
}
