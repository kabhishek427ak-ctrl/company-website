"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_LINKS, ROUTES } from "@/lib/constants";

type NavLinksProps = {
  mobile?: boolean;
  onNavigate?: () => void;
};

export default function NavLinks({
  mobile = false,
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === ROUTES.home) return pathname === ROUTES.home;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return NAV_LINKS.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={onNavigate}
      aria-current={isActive(link.href) ? "page" : undefined}
      className={
        mobile
          ? `font-semibold ${
              isActive(link.href)
                ? "text-primary"
                : "text-foreground-secondary hover:text-primary"
            }`
          : `text-sm font-semibold transition-colors ${
              isActive(link.href)
                ? "text-primary"
                : "text-foreground-secondary hover:text-primary"
            }`
      }
    >
      {link.name}
    </Link>
  ));
}
