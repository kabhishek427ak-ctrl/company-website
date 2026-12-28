import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonSize = "sm" | "md" | "lg";

type ButtonStyleOptions = {
  size?: ButtonSize;
  className?: string;
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2",
  md: "px-5 py-2",
  lg: "px-6 py-3",
};

export function buttonStyles({
  size = "md",
  className = "",
}: ButtonStyleOptions = {}) {
  return `rounded-lg bg-primary ${sizeClasses[size]} font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background ${className}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  size?: ButtonSize;
};

export default function Button({
  children,
  className,
  size,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonStyles({ size, className })} {...props}>
      {children}
    </button>
  );
}

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  size?: ButtonSize;
  className?: string;
};

export function LinkButton({
  href,
  children,
  size,
  className,
}: LinkButtonProps) {
  return (
    <Link href={href} className={buttonStyles({ size, className })}>
      {children}
    </Link>
  );
}
