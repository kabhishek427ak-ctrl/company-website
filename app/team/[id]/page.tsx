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
    <Suspense fallback={<p>Loading team member...</p>}>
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
    <main className="max-w-5xl mx-auto px-6 py-16">
      <Link
        href="/team"
        className="text-blue-600 dark:text-blue-400"
      >
        ← Back to Team
      </Link>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={member.photo?.alternativeText || member.name}
            width={600}
            height={600}
            unoptimized
            className="w-full rounded-2xl object-cover"
          />
        )}

        <div>
          <h1 className="text-4xl font-bold">
            {member.name}
          </h1>

          <h2 className="text-xl text-blue-600 dark:text-blue-400 mt-3">
            {member.designation}
          </h2>

          <p className="mt-6 leading-8 text-gray-700 dark:text-gray-300">
            {member.bio}
          </p>
        </div>
      </div>
    </main>
  );
}