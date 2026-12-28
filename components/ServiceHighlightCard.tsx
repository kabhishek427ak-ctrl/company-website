import Link from "next/link";

import Icon, { type IconName } from "@/components/ui/Icon";
import { ROUTES } from "@/lib/constants";

type ServiceHighlightCardProps = {
  title: string;
  description: string;
  icon?: IconName;
};

export default function ServiceHighlightCard({
  title,
  description,
  icon = "sparkles",
}: ServiceHighlightCardProps) {
  return (
    <div className="group rounded-2xl border border-border bg-surface p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-3xl">
        <Icon name={icon} className="h-7 w-7" />
      </div>
      <h3 className="mt-6 text-xl font-bold text-foreground">{title}</h3>
      <p className="mt-3 leading-7 text-foreground-secondary">{description}</p>
      <Link
        href={ROUTES.services}
        className="mt-6 inline-flex items-center gap-2 font-semibold text-primary transition"
      >
        Learn More
        <Icon
          name="arrow-right"
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}
