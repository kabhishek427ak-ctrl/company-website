import Link from "next/link";

import { ROUTES } from "@/lib/constants";

type BackLinkProps = {
  href: string;
  children: string;
};

export default function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground-secondary transition hover:border-primary hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
    >
      <span aria-hidden="true">←</span>
      {children}
    </Link>
  );
}

export const backLinks = {
  blog: { href: ROUTES.blog, label: "Back to Blogs" },
  services: { href: ROUTES.services, label: "Back to Services" },
  team: { href: ROUTES.team, label: "Back to Team" },
} as const;
