import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Badge from "@/components/ui/Badge";
import LoadingState from "@/components/ui/LoadingState";
import PageShell from "@/components/ui/PageShell";
import { EMPTY_CONTENT_SLUG, ROUTES } from "@/lib/constants";
import { getTeamMemberBySlug, getTeamMembers } from "@/lib/services/team";
import { getStrapiMediaUrl } from "@/lib/services/media";
import { slugify } from "@/lib/utils/slugify";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const members = await getTeamMembers();

  if (members.length === 0) {
    return [{ id: EMPTY_CONTENT_SLUG }];
  }

  return members.map((member) => ({
    id: member.slug || slugify(member.name),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  if (id === EMPTY_CONTENT_SLUG) {
    return {
      title: "Team Member Not Found",
      robots: { index: false, follow: false },
    };
  }

  const member = await getTeamMemberBySlug(id);

  if (!member) {
    return {
      title: "Team Member Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: member.name,
    description: member.bio,
    alternates: { canonical: ROUTES.teamMember(encodeURIComponent(id)) },
  };
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<LoadingState label="Loading team member..." />}>
      <TeamMemberDetails params={params} />
    </Suspense>
  );
}

async function TeamMemberDetails({ params }: Props) {
  const { id } = await params;

  if (id === EMPTY_CONTENT_SLUG) {
    notFound();
  }

  const member = await getTeamMemberBySlug(id);

  if (!member) {
    notFound();
  }

  const imageUrl = getStrapiMediaUrl(member.photo?.url);

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <Link
          href={ROUTES.team}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground-secondary transition hover:border-primary hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
        >
          <span>←</span>
          Back to Team
        </Link>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-sm md:grid-cols-2 md:gap-14 md:p-12">
          <div className="relative">
            {imageUrl ? (
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-surface-muted">
                <Image
                  src={imageUrl}
                  alt={member.photo?.alternativeText || member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/20 text-7xl font-bold text-primary">
                {member.name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <div>
            <Badge size="xs">Our Team</Badge>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {member.name}
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-primary">
              {member.designation}
            </h2>

            <div className="my-7 h-1 w-16 rounded-full bg-primary" />

            <p className="whitespace-pre-line text-base leading-8 text-foreground-secondary md:text-lg">
              {member.bio}
            </p>

            <Link
              href={ROUTES.contact}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface"
            >
              Get in Touch
              <span>→</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href={ROUTES.team}
            className="font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
          >
            ← Meet the rest of our team
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
