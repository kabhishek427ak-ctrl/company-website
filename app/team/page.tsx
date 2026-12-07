
import Link from "next/link";
import Image from "next/image";

import {
  getTeamMembers,
  getStrapiMediaUrl,
} from "@/lib/strapi";

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-6 py-20 dark:from-gray-900 dark:via-gray-950 dark:to-blue-950 md:py-28">
        <div className="mx-auto max-w-7xl text-center">

          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
            The People Behind Our Work
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Meet Our{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Team
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            Great ideas become reality when talented people work
            together. Get to know the people behind our success.
          </p>

        </div>
      </section>

      {/* Team Members */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          {members.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-16 text-center dark:border-gray-800 dark:bg-gray-900">
              <div className="text-4xl">👥</div>

              <h2 className="mt-4 text-xl font-bold">
                No Team Members Yet
              </h2>

              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Our team profiles will appear here soon.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <p className="font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  Our People
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                  The faces behind the work
                </h2>

                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  Meet the talented people who make everything possible.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member) => {
                  const imageUrl = getStrapiMediaUrl(
                    member.photo?.url
                  );

                  return (
                    <Link
                      key={member.documentId}
                      href={`/team/${member.documentId}`}
                      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-700"
                    >

                      {/* Profile Image */}
                      <div className="relative h-80 overflow-hidden bg-gray-100 dark:bg-gray-800">

                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={
                              member.photo?.alternativeText ||
                              member.name
                            }
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <span className="text-6xl text-gray-400">
                              👤
                            </span>
                          </div>
                        )}

                      </div>

                      {/* Member Information */}
                      <div className="p-7">

                        <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                          {member.name}
                        </h3>

                        <p className="mt-2 font-semibold text-blue-600 dark:text-blue-400">
                          {member.designation}
                        </p>

                        <p className="mt-4 line-clamp-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                          {member.bio}
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5 dark:border-gray-800">
                          <span className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                            View Profile
                          </span>

                          <span className="text-lg text-blue-600 transition-transform group-hover:translate-x-2 dark:text-blue-400">
                            →
                          </span>
                        </div>

                      </div>
                    </Link>
                  );
                })}
              </div>
            </>
          )}

        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-blue-600 px-8 py-14 text-center text-white md:px-16">

          <h2 className="text-3xl font-bold sm:text-4xl">
            Want to work with us?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Have a project in mind? Let's collaborate and create
            something meaningful together.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Contact Our Team →
          </Link>

        </div>
      </section>

    </main>
  );
}
