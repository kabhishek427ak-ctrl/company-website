import LiveBlogFeed from "@/components/LiveBlogFeed";

export default function Blog() {
    return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-8">
        Blogs
      </h1>

      <LiveBlogFeed />
    </main>
  );
}