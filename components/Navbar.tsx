import Link from "next/link";

import MobileNavigation from "@/components/MobileNavigation";
import NavLinks from "@/components/NavLinks";
import ThemeToggle from "@/components/ThemeToggle";
import Icon from "@/components/ui/Icon";
import { ROUTES } from "@/lib/constants";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href={ROUTES.home}
          className="text-2xl font-extrabold tracking-tight text-foreground"
        >
          Company<span className="text-primary">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLinks />
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggle />

          <Link
            href={ROUTES.contact}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            Contact Us
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>

        <MobileNavigation />
      </nav>
    </header>
  );
}
