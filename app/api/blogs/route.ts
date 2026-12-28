import { getBlogs } from "@/lib/services/blogs";
import { getStrapiMediaUrl } from "@/lib/services/media";

export async function GET() {
  try {
    const blogs = await getBlogs();

    const formattedBlogs = blogs.map((blog) => ({
      ...blog,
      coverImage: blog.coverImage
        ? {
            ...blog.coverImage,
            url: getStrapiMediaUrl(blog.coverImage.url) ?? blog.coverImage.url,
          }
        : null,
    }));

    return Response.json({ data: formattedBlogs });
  } catch (error) {
    console.error("Blog API Error:", error);

    if (isNamedStrapiError(error, "StrapiConfigurationError")) {
      return Response.json(
        { message: "The blog service is temporarily unavailable." },
        { status: 503 },
      );
    }

    if (isNamedStrapiError(error, "StrapiUnavailableError")) {
      return Response.json(
        { message: "The blog service is temporarily unavailable." },
        { status: 503 },
      );
    }

    if (isNamedStrapiError(error, "StrapiUpstreamError")) {
      return Response.json(
        { message: "Unable to fetch blogs from the CMS." },
        { status: 502 },
      );
    }

    return Response.json({ message: "Unable to fetch blogs" }, { status: 500 });
  }
}

function isNamedStrapiError(error: unknown, name: string): boolean {
  return error instanceof Error && error.name === name;
}
