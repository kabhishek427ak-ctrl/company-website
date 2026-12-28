import type { HTMLAttributes } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  size?: "sm" | "xs";
};

export default function Badge({
  children,
  className = "",
  size = "sm",
  ...props
}: BadgeProps) {
  const sizeClassName =
    size === "xs"
      ? "px-4 py-2 text-xs font-bold uppercase tracking-wider"
      : "px-4 py-2 text-sm font-semibold";

  return (
    <span
      className={`inline-block rounded-full border border-primary/20 bg-primary/10 text-primary ${sizeClassName} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
