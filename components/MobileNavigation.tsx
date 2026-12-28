"use client";

import { useState } from "react";
import Link from "next/link";

import NavLinks from "@/components/NavLinks";
import ThemeToggle from "@/components/ThemeToggle";
import Icon from "@/components/ui/Icon";
import { ROUTES } from "@/lib/constants";

export default function MobileNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex items-center gap-3 md:hidden">
      <ThemeToggle />

      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        className="rounded-lg border border-border p-2 text-foreground-secondary transition-colors hover:bg-surface-muted hover:text-foreground"
      >
        <Icon name={menuOpen ? "x" : "menu"} className="h-6 w-6" />
      </button>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full border-t border-border bg-background px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-5">
            <NavLinks mobile onNavigate={closeMenu} />

            <Link
              href={ROUTES.contact}
              onClick={closeMenu}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-center font-semibold text-primary-foreground transition hover:bg-primary-hover"
            >
              Contact Us
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
