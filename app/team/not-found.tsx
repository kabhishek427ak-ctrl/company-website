import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold">
        Team Member Not Found
      </h1>

      <p className="mt-3">
        We couldn't find this team member.
      </p>

      <Link
        href="/team"
        className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-lg"
      >
        Back to Team
      </Link>
    </div>
  );
}