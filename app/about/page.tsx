import type { Metadata } from "next";
import Link from "next/link";

import Badge from "@/components/ui/Badge";
import CTABanner from "@/components/ui/CTABanner";
import Icon from "@/components/ui/Icon";
import PageShell from "@/components/ui/PageShell";
import { ROUTES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn more about ${SITE.name} and our approach to digital solutions.`,
};

const VALUES = [
  {
    icon: "target",
    title: "Our Mission",
    description:
      "Our mission is to help businesses grow through innovative technology, thoughtful design and reliable digital solutions.",
  },
  {
    icon: "rocket",
    title: "Our Vision",
    description:
      "Our vision is to create meaningful digital experiences that empower businesses and make technology more accessible.",
  },
  {
    icon: "handshake",
    title: "Our Values",
    description:
      "We believe in creativity, transparency, collaboration and delivering quality in everything we build.",
  },
] as const;

export default function About() {
  return (
    <PageShell>
      <section className="bg-gradient-to-br from-background-secondary via-background to-surface-muted px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Badge>About Our Company</Badge>
            <h1 className="mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Turning ideas into{" "}
              <span className="text-primary">digital experiences.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground-secondary">
              We are dedicated to helping businesses succeed through modern
              technology, creative thinking and meaningful digital solutions.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={ROUTES.team}
                className="rounded-lg bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Meet Our Team →
              </Link>
              <Link
                href={ROUTES.contact}
                className="rounded-lg border border-border px-7 py-3.5 font-semibold text-foreground transition hover:bg-surface-muted"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-widest text-primary">
              Who We Are
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Building solutions that make a difference
            </h2>
            <p className="mt-6 leading-8 text-foreground-secondary">
              Welcome to our company. We focus on delivering digital experiences
              that combine functionality, creativity and performance.
            </p>
            <p className="mt-4 leading-8 text-foreground-secondary">
              From developing modern websites to creating intuitive user
              experiences, our goal is to turn ideas into solutions that create
              value.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-hover p-10 text-primary-foreground shadow-xl md:p-14">
            <div className="relative z-10">
              <Icon name="sparkles" className="h-12 w-12" />
              <h3 className="mt-8 text-3xl font-bold">
                Innovation meets creativity.
              </h3>
              <p className="mt-4 leading-7 opacity-90">
                We bring technology and creative thinking together to build
                better digital experiences.
              </p>
            </div>
            <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full border-[35px] border-current opacity-10" />
          </div>
        </div>
      </section>

      <section className="bg-background-secondary px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-primary">
              What Drives Us
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Our mission, vision and values
            </h2>
            <p className="mt-4 text-foreground-secondary">
              The principles that guide our work and shape our approach.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-border bg-surface p-8 shadow-sm transition hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-3xl">
                  <Icon name={value.icon} className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 leading-7 text-foreground-secondary">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <CTABanner
          title="Let's build something great together."
          description="Have an idea or a project in mind? We'd love to hear from you."
          href={ROUTES.contact}
          label="Get In Touch →"
        />
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-10">
        <Link
          href={ROUTES.home}
          className="font-semibold text-foreground-muted transition hover:text-primary"
        >
          ← Back to Home
        </Link>
      </div>
    </PageShell>
  );
}
