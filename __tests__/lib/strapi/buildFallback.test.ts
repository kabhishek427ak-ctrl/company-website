import {
  StrapiConfigurationError,
  StrapiUnavailableError,
} from "@/lib/strapi/client";
import { withStrapiBuildFallback } from "@/lib/strapi/buildFallback";

describe("withStrapiBuildFallback", () => {
  const originalNextPhase = process.env.NEXT_PHASE;

  afterEach(() => {
    if (originalNextPhase === undefined) {
      delete process.env.NEXT_PHASE;
    } else {
      process.env.NEXT_PHASE = originalNextPhase;
    }
  });

  test.each([
    new StrapiConfigurationError(),
    new StrapiUnavailableError("CMS is unavailable"),
  ])("uses the fallback during production builds for %p", async (error) => {
    process.env.NEXT_PHASE = "phase-production-build";

    await expect(
      withStrapiBuildFallback(async () => {
        throw error;
      }, []),
    ).resolves.toEqual([]);
  });

  test("rethrows CMS availability errors outside production builds", async () => {
    delete process.env.NEXT_PHASE;
    const error = new StrapiUnavailableError("CMS is unavailable");

    await expect(
      withStrapiBuildFallback(async () => {
        throw error;
      }, []),
    ).rejects.toBe(error);
  });

  test("rethrows unexpected errors during production builds", async () => {
    process.env.NEXT_PHASE = "phase-production-build";
    const error = new Error("Invalid CMS data");

    await expect(
      withStrapiBuildFallback(async () => {
        throw error;
      }, []),
    ).rejects.toBe(error);
  });
});
