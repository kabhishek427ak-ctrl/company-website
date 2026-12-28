import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

let rateLimiter: Ratelimit | undefined;

function getRateLimiter(): Ratelimit {
  if (rateLimiter) {
    return rateLimiter;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Upstash Redis is not configured.");
  }

  const redis = new Redis({
    url,
    token,
  });

  rateLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "10 m"),
    prefix: "contact-form",
    analytics: false,
  });

  return rateLimiter;
}

export async function checkContactRateLimit(identifier: string) {
  return getRateLimiter().limit(identifier);
}
