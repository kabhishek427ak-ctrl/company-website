import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import BackLink from "@/components/ui/BackLink";
import Badge from "@/components/ui/Badge";
import CTABanner from "@/components/ui/CTABanner";
import PageShell from "@/components/ui/PageShell";
import { EMPTY_CONTENT_SLUG, ROUTES } from "@/lib/constants";
import { getStrapiMediaUrl } from "@/lib/services/media";
import { getServiceBySlug, getServices } from "@/lib/services/services";

export const instant = false;
export const ensureStatic = "navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

type Service = NonNullable<Awaited<ReturnType<typeof getServiceBySlug>>>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_CONTENT_SLUG) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  const service = await getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: ROUTES.service(encodeURIComponent(slug)) },
  };
}

export async function generateStaticParams() {
  const services = await getServices();

  if (services.length === 0) {
    return [{ slug: EMPTY_CONTENT_SLUG }];
  }

  return services
    .filter((service) => Boolean(service.slug))
    .map((service) => ({ slug: service.slug }));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  if (slug === EMPTY_CONTENT_SLUG) {
    notFound();
  }

  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetails service={service} />;
}

function ServiceDetails({ service }: { service: Service }) {
  const imageUrl = getStrapiMediaUrl(service.image?.[0]?.url);

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">
        <BackLink href={ROUTES.services}>Back to Services</BackLink>

        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
          {imageUrl ? (
            <div className="relative aspect-[16/7] w-full overflow-hidden bg-surface-muted">
              <Image
                src={imageUrl}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, 1152px"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div className="flex aspect-[16/5] items-center justify-center bg-gradient-to-br from-primary/10 to-primary/20">
              <span className="text-3xl font-bold text-primary">
                {service.title}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-10 p-6 md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <Badge size="xs">Our Service</Badge>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {service.title}
              </h1>

              <div className="my-6 h-1 w-16 rounded-full bg-primary" />

              <p className="whitespace-pre-line text-base leading-8 text-foreground-secondary md:text-lg">
                {service.description}
              </p>
            </div>

            <div className="h-fit rounded-2xl border border-primary/20 bg-primary/5 p-6 md:min-w-64">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Pricing
              </p>

              <p className="mt-3 text-2xl font-extrabold text-foreground">
                {service.price}
              </p>

              <p className="mt-2 text-sm text-foreground-secondary">
                Contact us for a customized quote.
              </p>

              <Link
                href={ROUTES.contact}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface"
              >
                Get a Quote <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <section className="mt-12">
          <CTABanner
            title="Ready to get started?"
            description="Let's discuss your requirements and find the right solution for your business."
            href={ROUTES.contact}
            label="Contact Our Team"
            className="px-6 py-12 md:px-12"
          />
        </section>
      </section>
    </PageShell>
  );
}
