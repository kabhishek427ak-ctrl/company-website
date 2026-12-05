import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-bold text-gray-800">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Blog Not Found
      </h2>

      <p className="text-gray-600 mt-3">
        Sorry, the blog post you are looking for doesn't exist.
      </p>

      <Link
        href="/blog"
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Back to Blogs
      </Link>
    </div>
  );
}