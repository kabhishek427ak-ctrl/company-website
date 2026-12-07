
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getServiceBySlug,
  getStrapiMediaUrl,
} from "@/lib/strapi";

type Props = {
  params: Promise<{ slug: string }>;
};

export default function Page({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 px-6 py-20 text-center text-gray-600 dark:bg-gray-950 dark:text-gray-300">
          <p className="animate-pulse text-lg">
            Loading service...
          </p>
        </main>
      }
    >
      <ServiceDetails params={params} />
    </Suspense>
  );
}

async function ServiceDetails({ params }: Props) {
  const { slug } = await params;

  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const imageUrl = getStrapiMediaUrl(service.image?.[0]?.url);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">

        {/* Back navigation */}
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
        >
          ← Back to Services
        </Link>

        {/* Service card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">

          {/* Service image */}
          {imageUrl ? (
            <div className="relative aspect-[16/7] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
              <Image
                src={imageUrl}
                alt={service.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 1152px"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div className="flex aspect-[16/5] items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-950 dark:to-indigo-950">
              <span className="text-3xl font-bold text-blue-600 dark:text-blue-300">
                {service.title}
              </span>
            </div>
          )}

          {/* Service information */}
          <div className="grid grid-cols-1 gap-10 p-6 md:grid-cols-[1fr_auto] md:p-12">

            <div>
              <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Our Service
              </span>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl dark:text-white">
                {service.title}
              </h1>

              <div className="my-6 h-1 w-16 rounded-full bg-blue-600 dark:bg-blue-400" />

              <p className="whitespace-pre-line text-base leading-8 text-gray-600 md:text-lg dark:text-gray-300">
                {service.description}
              </p>
            </div>

            {/* Pricing */}
            <div className="h-fit rounded-2xl border border-blue-100 bg-blue-50 p-6 md:min-w-64 dark:border-blue-900 dark:bg-blue-950/40">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Pricing
              </p>

              <p className="mt-3 text-2xl font-extrabold text-gray-900 dark:text-white">
                {service.price}
              </p>

              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Contact us for a customized quote.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
              >
                Get a Quote
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-12 text-center text-white md:px-12">
          <h2 className="text-2xl font-bold md:text-3xl">
            Ready to get started?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Let's discuss your requirements and find the right
            solution for your business.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex rounded-full bg-white px-8 py-3 font-semibold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}
