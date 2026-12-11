"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="
        inline-flex items-center justify-center gap-2
        px-4 py-2 rounded-lg
        bg-gray-200 text-gray-900
        border border-gray-300
        hover:bg-gray-300
        dark:bg-gray-700 dark:text-yellow-300
        dark:border-gray-500
        dark:hover:bg-gray-600
        transition-all duration-200
        font-medium shadow-sm
      "
      aria-label="Toggle dark mode"
      type="button"
    >
      {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
