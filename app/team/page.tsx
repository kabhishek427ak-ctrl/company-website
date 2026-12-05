import Link from "next/link";
import Image from "next/image";

import {
  getTeamMembers,
  getStrapiMediaUrl,
} from "@/lib/strapi";

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-center mb-4">
        Meet Our Team
      </h1>

      <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
        Meet the people behind our success.
      </p>

      {members.length === 0 ? (
        <p className="text-center">No team members found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member) => {
            const imageUrl = getStrapiMediaUrl(
              member.photo?.url
            );

            return (
              <Link
                key={member.documentId}
                href={`/team/${member.documentId}`}
                className="border rounded-xl overflow-hidden hover:shadow-lg transition dark:border-gray-700"
              >
                {imageUrl && (
                  <Image
                    src={imageUrl}
                    alt={member.photo?.alternativeText || member.name}
                    width={500}
                    height={400}
                    unoptimized
                    className="w-full h-64 object-cover"
                  />
                )}

                <div className="p-6">
                  <h2 className="text-xl font-bold">
                    {member.name}
                  </h2>

                  <p className="text-blue-600 dark:text-blue-400 mt-2">
                    {member.designation}
                  </p>

                  <p className="text-gray-600 dark:text-gray-300 mt-3 line-clamp-3">
                    {member.bio}
                  </p>

                  <p className="mt-4 font-semibold">
                    View Profile →
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}