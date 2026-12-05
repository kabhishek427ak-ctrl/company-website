"use client";

import { useState } from "react";
import useSWR from "swr";
import BlogCard from "@/components/BlogCard";
import type { BlogPost } from "@/lib/types";

type BlogResponse = {
  data: BlogPost[];
};

const fetcher = async (url: string): Promise<BlogResponse> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return response.json();
};

export default function LiveBlogFeed() {
  const [search, setSearch] = useState("");

  const { data, error, isLoading, mutate } =
    useSWR<BlogResponse>("/api/blogs", fetcher, {
      refreshInterval: 60000,
      revalidateOnFocus: true,
    });

  if (isLoading) {
    return <p>Loading blogs...</p>;
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-600 mb-4">
          Unable to load blogs.
        </p>

        <button
          onClick={() => mutate()}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  const blogs = data?.data ?? [];

  const filteredBlogs = blogs.filter((blog) => {
    const searchTerm = search.toLowerCase().trim();

    return (
      blog.title.toLowerCase().includes(searchTerm) ||
      blog.subTitle.toLowerCase().includes(searchTerm) ||
      blog.author.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div>
      {/* Search input */}
      <div className="max-w-xl mx-auto mb-10">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search blogs by title, author..."
          className="w-full border rounded-lg px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Blog listing */}
      {filteredBlogs.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No matching blog posts found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredBlogs.map((blog, index) => (
            <BlogCard
              key={blog.documentId}
              title={blog.title}
              subTitle={blog.subTitle}
              slug={blog.slug}
              author={blog.author}
              publishedAt={blog.publishedAt}
              image={blog.coverImage?.url ?? undefined}
              priority={index === 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}