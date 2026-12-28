import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "X-XSS-Protection",
    value: "0",
  },
];

const strapiImagePattern = (() => {
  const configuredUrl = process.env.STRAPI_URL;

  if (!configuredUrl) return undefined;

  try {
    const url = new URL(configuredUrl);
    const protocol: "http" | "https" =
      url.protocol === "https:" ? "https" : "http";

    return url.port
      ? {
          protocol,
          hostname: url.hostname,
          port: url.port,
          pathname: "/**",
        }
      : {
          protocol,
          hostname: url.hostname,
          pathname: "/**",
        };
  } catch {
    return undefined;
  }
})();

const isLocalStrapiHost = ["localhost", "127.0.0.1", "::1"].includes(
  strapiImagePattern?.hostname ?? "",
);

const nextConfig: NextConfig = {
  poweredByHeader: false,

  cacheComponents: true,
  partialPrefetching: true,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders.filter(
          (header) =>
            header.key !== "Strict-Transport-Security" ||
            process.env.NODE_ENV === "production",
        ),
      },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    // Next.js 16 blocks image optimization for private IPs by default.
    // The local Strapi instance is trusted only during local development.
    dangerouslyAllowLocalIP:
      process.env.NODE_ENV === "development" && isLocalStrapiHost,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      ...(strapiImagePattern ? [strapiImagePattern] : []),
    ],
  },
};

export default nextConfig;
