import { getBlogs, getStrapiMediaUrl } from "@/lib/strapi";

export async function GET() {
  try {
    const blogs = await getBlogs();

    const formattedBlogs = blogs.map((blog) => ({
      ...blog,
      coverImage: blog.coverImage
        ? {
            ...blog.coverImage,
            url:
              getStrapiMediaUrl(blog.coverImage.url) ??
              blog.coverImage.url,
          }
        : null,
    }));

    return Response.json({ data: formattedBlogs });
  } catch (error) {
    console.error("Blog API Error:", error);

    return Response.json(
      { message: "Unable to fetch blogs" },
      { status: 500 }
    );
  }
}