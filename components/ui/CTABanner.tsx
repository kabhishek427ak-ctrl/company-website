import Link from "next/link";

type CTABannerProps = {
  title: string;
  description: string;
  href: string;
  label: string;
  className?: string;
};

export default function CTABanner({
  title,
  description,
  href,
  label,
  className = "",
}: CTABannerProps) {
  return (
    <div
      className={`mx-auto max-w-7xl rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground md:px-16 ${className}`}
    >
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>

      <p className="mx-auto mt-4 max-w-xl opacity-90">{description}</p>

      <Link
        href={href}
        className="mt-8 inline-block rounded-lg bg-surface px-8 py-3.5 font-semibold text-primary transition hover:-translate-y-1 hover:bg-surface-muted focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 focus:ring-offset-primary"
      >
        {label}
      </Link>
    </div>
  );
}
