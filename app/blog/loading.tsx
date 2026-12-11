export default function BlogLoading() {
  return (
    <main
      aria-busy="true"
      className="flex justify-center items-center min-h-[300px] min-h-screen bg-gray-50 px-6 py-16 dark:bg-gray-950"
    >
      <p role="status" className="sr-only animate-pulse">
        Loading blogs...
      </p>

      {/* Keep your existing heading and BlogCardSkeleton grid here */}
    </main>
  );
}
