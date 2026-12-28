import { LinkButton } from "@/components/ui/Button";

type NotFoundStateProps = {
  title: string;
  message: string;
  href: string;
  linkLabel: string;
  showCode?: boolean;
};

export default function NotFoundState({
  title,
  message,
  href,
  linkLabel,
  showCode = false,
}: NotFoundStateProps) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      {showCode && <h1 className="text-6xl font-bold text-primary">404</h1>}

      {showCode ? (
        <h2 className="mt-4 text-2xl font-semibold">{title}</h2>
      ) : (
        <h1 className="text-4xl font-bold">{title}</h1>
      )}

      <p className="mt-3 text-foreground-secondary">{message}</p>

      <LinkButton href={href} size="lg" className="mt-6 inline-flex">
        {linkLabel}
      </LinkButton>
    </main>
  );
}
