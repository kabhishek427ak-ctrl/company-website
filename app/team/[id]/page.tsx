
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getTeamMemberById,
  getStrapiMediaUrl,
} from "@/lib/strapi";

type Props = {
  params: Promise<{ id: string }>;
};

export default function Page({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 px-6 py-20 text-center text-gray-600 dark:bg-gray-950 dark:text-gray-300">
          <p className="animate-pulse text-lg">
            Loading team member...
          </p>
        </main>
      }
    >
      <TeamMemberDetails params={params} />
    </Suspense>
  );
}

async function TeamMemberDetails({ params }: Props) {
  const { id } = await params;

  const member = await getTeamMemberById(id);

  if (!member) {
    notFound();
  }

  const imageUrl = getStrapiMediaUrl(member.photo?.url);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">

        {/* Back navigation */}
        <Link
          href="/team"
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
        >
          <span>←</span>
          Back to Team
        </Link>

        {/* Profile card */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 md:gap-14 md:p-12 dark:border-gray-800 dark:bg-gray-900">

          {/* Profile image */}
          <div className="relative">
            {imageUrl ? (
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
                <Image
                  src={imageUrl}
                  alt={
                    member.photo?.alternativeText || member.name
                  }
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 text-7xl font-bold text-blue-600 dark:from-blue-950 dark:to-indigo-950 dark:text-blue-300">
                {member.name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Profile information */}
          <div>
            <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              Our Team
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl dark:text-white">
              {member.name}
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-blue-600 dark:text-blue-400">
              {member.designation}
            </h2>

            <div className="my-7 h-1 w-16 rounded-full bg-blue-600 dark:bg-blue-400" />

            <p className="whitespace-pre-line text-base leading-8 text-gray-600 md:text-lg dark:text-gray-300">
              {member.bio}
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
            >
              Get in Touch
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="mt-10 text-center">
          <Link
            href="/team"
            className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Meet the rest of our team
          </Link>
        </div>
      </section>
    </main>
  );
}
