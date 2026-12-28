import { createServer } from "node:http";

const service = {
  id: 1,
  documentId: "seeded-service",
  title: "Seeded service",
  description: "Seeded service description",
  price: "Contact us",
  slug: "seeded-service",
  image: [],
};

const blog = {
  id: 1,
  documentId: "seeded-blog",
  title: "Seeded article",
  slug: "seeded-article",
  subTitle: "A seeded article for smoke testing",
  content: [],
  author: "Test author",
  featured: true,
  publishedAt: "2025-01-01T00:00:00.000Z",
  coverImage: null,
};

const teamMember = {
  id: 1,
  documentId: "seeded-member",
  slug: "seeded-member",
  name: "Seeded Member",
  designation: "Test Engineer",
  bio: "A seeded profile for build validation.",
  photo: null,
};

const pagination = (total) => ({
  page: 1,
  pageSize: 100,
  pageCount: 1,
  total,
});

const server = createServer((request, response) => {
  response.setHeader("content-type", "application/json");

  if (request.url === "/health") {
    response.writeHead(200).end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (request.url?.startsWith("/api/services")) {
    response.writeHead(200).end(
      JSON.stringify({
        data: [service],
        meta: {
          pagination: { page: 1, pageSize: 100, pageCount: 1, total: 1 },
        },
      }),
    );
    return;
  }

  if (request.url?.startsWith("/api/blogs")) {
    response.writeHead(200).end(
      JSON.stringify({
        data: [blog],
        meta: { pagination: pagination(1) },
      }),
    );
    return;
  }

  if (request.url?.startsWith("/api/team-members")) {
    response.writeHead(200).end(
      JSON.stringify({
        data: [teamMember],
        meta: { pagination: pagination(1) },
      }),
    );
    return;
  }

  response.writeHead(404).end(JSON.stringify({ error: "Not found" }));
});

server.listen(1337, "127.0.0.1");
