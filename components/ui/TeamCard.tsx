import Image from "next/image";
import Link from "next/link";

import Icon from "@/components/ui/Icon";
import { ROUTES } from "@/lib/constants";
import { getStrapiMediaUrl } from "@/lib/services/media";
import type { TeamMember } from "@/lib/types";
import { slugify } from "@/lib/utils/slugify";

type TeamCardProps = {
  member: TeamMember;
};

export default function TeamCard({ member }: TeamCardProps) {
  const imageUrl = getStrapiMediaUrl(member.photo?.url);

  return (
    <Link
      href={ROUTES.teamMember(member.slug || slugify(member.name))}
      className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
    >
      <div className="relative h-80 overflow-hidden bg-surface-muted">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={member.photo?.alternativeText || member.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Icon
              name="user"
              className="h-16 w-16 text-foreground-muted"
              label="Team member placeholder"
            />
          </div>
        )}
      </div>

      <div className="p-7">
        <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
          {member.name}
        </h3>
        <p className="mt-2 font-semibold text-primary">{member.designation}</p>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-foreground-secondary">
          {member.bio}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
            View Profile
          </span>
          <Icon
            name="arrow-right"
            className="text-primary transition-transform group-hover:translate-x-2"
          />
        </div>
      </div>
    </Link>
  );
}
