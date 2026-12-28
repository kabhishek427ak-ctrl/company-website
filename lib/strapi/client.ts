import { z } from "zod";

import { STRAPI_TIMEOUT_MS } from "@/lib/constants";

const PAGE_SIZE = 100;

type StrapiPagination = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

const paginationSchema = z.object({
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  pageCount: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
});

const createStrapiResponseSchema = <T extends z.ZodType>(dataSchema: T) =>
  z.object({ data: dataSchema });

const createStrapiPageSchema = <T extends z.ZodType>(dataSchema: T) =>
  z.object({
    data: z.array(dataSchema),
    meta: z.object({ pagination: paginationSchema }),
  });

export class StrapiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StrapiError";
  }
}

export class StrapiConfigurationError extends StrapiError {
  constructor(message = "STRAPI_URL is not configured.") {
    super(message);
    this.name = "StrapiConfigurationError";
  }
}

export class StrapiUnavailableError extends StrapiError {
  constructor(message: string) {
    super(message);
    this.name = "StrapiUnavailableError";
  }
}

export class StrapiUpstreamError extends StrapiError {
  readonly status: number;
  readonly statusText?: string;

  constructor(status: number, statusText?: string) {
    super(
      `Strapi returned HTTP ${status}${statusText ? `: ${statusText}` : ""}`,
    );
    this.name = "StrapiUpstreamError";
    this.status = status;
    this.statusText = statusText;
  }
}

export function getStrapiUrl(): string | undefined {
  const configuredUrl = process.env.STRAPI_URL?.trim();

  if (!configuredUrl) return undefined;

  let url: URL;

  try {
    url = new URL(configuredUrl);
  } catch {
    throw new StrapiConfigurationError(
      "STRAPI_URL must be a valid HTTP or HTTPS URL.",
    );
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new StrapiConfigurationError(
      "STRAPI_URL must use the HTTP or HTTPS protocol.",
    );
  }

  return configuredUrl.replace(/\/+$/, "");
}

async function fetchWithTimeout<T = Response>(
  url: string,
  init?: RequestInit,
  consume: (response: Response) => Promise<T> = async (response) =>
    response as T,
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), STRAPI_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
    });
    return await consume(response);
  } catch (error) {
    if (error instanceof StrapiError) {
      throw error;
    }

    const message =
      error instanceof Error && error.name === "AbortError"
        ? `Strapi request timed out after ${STRAPI_TIMEOUT_MS}ms.`
        : error instanceof Error
          ? error.message
          : "Unknown network error";

    throw new StrapiUnavailableError(`Strapi request failed: ${message}`);
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchStrapiRequest(
  path: string,
  init?: RequestInit,
): Promise<Response> {
  const strapiUrl = getStrapiUrl();

  if (!strapiUrl) {
    throw new StrapiConfigurationError();
  }

  const response = await fetchWithTimeout(`${strapiUrl}${path}`, init);

  if (!response.ok) {
    throw new StrapiUpstreamError(response.status, response.statusText);
  }

  return response;
}

export async function fetchStrapi<T>(
  path: string,
  schema: z.ZodType<T>,
): Promise<T> {
  try {
    const result = await fetchStrapiJson(path);

    return createStrapiResponseSchema(schema).parse(result).data;
  } catch (error) {
    return handleStrapiFailure(path, error);
  }
}

async function fetchStrapiPage<T>(
  path: string,
  schema: z.ZodType<T>,
): Promise<{ data: T[]; meta: { pagination: StrapiPagination } }> {
  try {
    const result = await fetchStrapiJson(path);

    return createStrapiPageSchema(schema).parse(result);
  } catch (error) {
    return handleStrapiFailure(path, error);
  }
}

async function fetchStrapiJson(path: string): Promise<unknown> {
  const strapiUrl = getStrapiUrl();

  if (!strapiUrl) {
    throw new StrapiConfigurationError();
  }

  return fetchWithTimeout(
    `${strapiUrl}${path}`,
    undefined,
    async (response) => {
      if (!response.ok) {
        throw new StrapiUpstreamError(response.status, response.statusText);
      }

      return response.json();
    },
  );
}

export async function fetchAllStrapiPages<T>(
  path: string,
  schema: z.ZodType<T>,
): Promise<T[]> {
  const separator = path.includes("?") ? "&" : "?";
  const firstPage = await fetchStrapiPage<T>(
    `${path}${separator}pagination[page]=1&pagination[pageSize]=${PAGE_SIZE}`,
    schema,
  );

  const { pageCount } = firstPage.meta.pagination;
  if (pageCount <= 1) return firstPage.data;

  const remainingPages = await Promise.all(
    Array.from({ length: pageCount - 1 }, (_, index) => {
      const page = index + 2;
      return fetchStrapiPage<T>(
        `${path}${separator}pagination[page]=${page}&pagination[pageSize]=${PAGE_SIZE}`,
        schema,
      );
    }),
  );

  return [...firstPage.data, ...remainingPages.flatMap((page) => page.data)];
}

export function getStrapiMediaUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;

  try {
    const strapiUrl = getStrapiUrl();
    return strapiUrl ? `${strapiUrl}${url}` : undefined;
  } catch {
    return undefined;
  }
}

function handleStrapiFailure<T>(path: string, error: unknown): T {
  const message = error instanceof Error ? error.message : "Unknown error";
  const fullMessage = `[Strapi] Request failed for ${path}: ${message}`;

  if (error instanceof StrapiError) {
    throw error;
  }

  throw new Error(fullMessage, { cause: error });
}
