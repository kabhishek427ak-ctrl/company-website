import type { Metadata } from "next";
import Link from "next/link";

import FeaturedBlogs from "@/components/FeaturedBlogs";
import ServiceHighlightCard from "@/components/ServiceHighlightCard";
import Badge from "@/components/ui/Badge";
import CTABanner from "@/components/ui/CTABanner";
import { HOME_HIGHLIGHTS, ROUTES, SITE } from "@/lib/constants";
import { getServices } from "@/lib/services/services";

export const metadata: Metadata = {
  title: "Home",
  description: SITE.description,
};

export const instant = false;

async function getHomeHighlights() {
  "use cache";

  const services = await getServices();

  if (services.length === 0) return HOME_HIGHLIGHTS;

  return services.slice(0, 3).map((service, index) => ({
    title: service.title,
    description: service.description,
    icon: HOME_HIGHLIGHTS[index]?.icon,
  }));
}

export default async function Home() {
  const highlights = await getHomeHighlights();

  return (
    <main className="bg-background text-foreground">
      <section className="relative overflow-hidden bg-gradient-to-br from-background-secondary via-background to-surface-muted px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Badge className="inline-flex">Digital Innovation Agency</Badge>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-7xl">
              We build digital experiences that{" "}
              <span className="text-primary">move businesses forward.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground-secondary">
              From web development to digital strategy, we transform ambitious
              ideas into meaningful digital products that help businesses grow.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={ROUTES.services}
                className="rounded-lg bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Explore Our Services →
              </Link>
              <Link
                href={ROUTES.contact}
                className="rounded-lg border border-border px-7 py-3.5 font-semibold text-foreground transition hover:bg-surface-muted"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="font-semibold uppercase tracking-widest text-primary">
              What We Do
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Solutions built for your success
            </h2>
            <p className="mt-4 text-foreground-secondary">
              We combine technology, creativity and strategy to deliver digital
              solutions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((service) => (
              <ServiceHighlightCard key={service.title} {...service} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={ROUTES.services}
              className="font-semibold text-primary hover:underline"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background-secondary px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-semibold uppercase tracking-widest text-primary">
                Our Blog
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Latest Insights &amp; Articles
              </h2>
              <p className="mt-3 text-foreground-secondary">
                Explore ideas, insights and the latest technology trends.
              </p>
            </div>
            <Link
              href={ROUTES.blog}
              className="font-semibold text-primary hover:underline"
            >
              View All Articles →
            </Link>
          </div>
          <FeaturedBlogs />
        </div>
      </section>

      <section className="px-6 py-20">
        <CTABanner
          title="Have a project in mind?"
          description="Let's turn your ideas into something extraordinary. Get in touch with our team today."
          href={ROUTES.contact}
          label="Contact Us →"
        />
      </section>
    </main>
  );
}
