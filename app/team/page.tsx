import type { Metadata } from "next";

import Badge from "@/components/ui/Badge";
import CTABanner from "@/components/ui/CTABanner";
import Icon from "@/components/ui/Icon";
import PageShell from "@/components/ui/PageShell";
import TeamCard from "@/components/ui/TeamCard";
import { ROUTES } from "@/lib/constants";
import { getTeamMembers } from "@/lib/services/team";
import { slugify } from "@/lib/utils/slugify";

export const instant = false;

export function generateMetadata(): Metadata {
  return {
    title: "Our Team",
    description:
      "Meet the people behind our digital solutions and creative work.",
    alternates: { canonical: ROUTES.team },
  };
}

export async function generateStaticParams() {
  const members = await getTeamMembers();

  return members.map((member) => ({
    id: member.slug || slugify(member.name),
  }));
}

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <PageShell>
      <section className="bg-gradient-to-br from-background-secondary via-background to-surface-muted px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <Badge>The People Behind Our Work</Badge>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Meet Our <span className="text-primary">Team</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-foreground-secondary">
            Great ideas become reality when talented people work together. Get
            to know the people behind our success.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          {members.length === 0 ? (
            <div className="rounded-2xl border border-border bg-background-secondary px-6 py-16 text-center">
              <Icon name="users" className="h-10 w-10 text-foreground-muted" />

              <h2 className="mt-4 text-xl font-bold text-foreground">
                No Team Members Yet
              </h2>

              <p className="mt-2 text-foreground-secondary">
                Our team profiles will appear here soon.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <p className="font-semibold uppercase tracking-widest text-primary">
                  Our People
                </p>

                <h2 className="mt-3 text-3xl font-bold text-foreground">
                  The faces behind the work
                </h2>

                <p className="mt-3 text-foreground-secondary">
                  Meet the talented people who make everything possible.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member) => (
                  <TeamCard key={member.documentId} member={member} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="px-6 pb-20">
        <CTABanner
          title="Want to work with us?"
          description="Have a project in mind? Let's collaborate and create something meaningful together."
          href={ROUTES.contact}
          label="Contact Our Team →"
          className="py-14"
        />
      </section>
    </PageShell>
  );
}
