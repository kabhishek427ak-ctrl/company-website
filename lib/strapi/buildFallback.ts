import {
  StrapiConfigurationError,
  StrapiUnavailableError,
} from "@/lib/strapi/client";

const PRODUCTION_BUILD_PHASE = "phase-production-build";

export async function withStrapiBuildFallback<T>(
  load: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await load();
  } catch (error) {
    const isBuild = process.env.NEXT_PHASE === PRODUCTION_BUILD_PHASE;
    const isUnavailable =
      error instanceof StrapiConfigurationError ||
      error instanceof StrapiUnavailableError;

    if (isBuild && isUnavailable) return fallback;

    throw error;
  }
}
