import { SITE } from "@/lib/constants";
import { getCurrentYear } from "@/lib/utils/getCurrentYear";

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-border bg-background-secondary px-6 py-8 text-foreground">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-xl font-bold text-foreground">{SITE.name}</h2>

        <p className="mt-2 text-foreground-secondary">
          Building digital experiences for the future.
        </p>

        <p className="mt-6 text-sm text-foreground-muted">
          © {currentYear} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
