/**
 * @jest-environment node
 */

import { GET } from "@/app/api/health/cms/route";
import {
  fetchStrapiRequest,
  StrapiConfigurationError,
  StrapiUnavailableError,
  StrapiUpstreamError,
} from "@/lib/strapi/client";

jest.mock("@/lib/strapi/client", () => ({
  fetchStrapiRequest: jest.fn(),
  StrapiConfigurationError: class StrapiConfigurationError extends Error {},
  StrapiUnavailableError: class StrapiUnavailableError extends Error {},
  StrapiUpstreamError: class StrapiUpstreamError extends Error {},
}));

const mockFetchStrapiRequest = jest.mocked(fetchStrapiRequest);

describe("CMS health endpoint", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns 200 when the CMS responds", async () => {
    mockFetchStrapiRequest.mockResolvedValue({} as Response);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: "ok" });
    expect(mockFetchStrapiRequest).toHaveBeenCalledWith(
      "/api/services?pagination[pageSize]=1",
    );
  });

  it.each([
    [new StrapiConfigurationError("missing URL"), 503],
    [new StrapiUnavailableError("CMS timeout"), 503],
    [new StrapiUpstreamError(500), 502],
  ])(
    "returns the expected status for CMS failures",
    async (error, expectedStatus) => {
      mockFetchStrapiRequest.mockRejectedValue(error);

      const response = await GET();

      expect(response.status).toBe(expectedStatus);
      await expect(response.json()).resolves.toEqual({ status: "unavailable" });
    },
  );

  it("returns 500 for an unexpected failure", async () => {
    mockFetchStrapiRequest.mockRejectedValue(new Error("Unexpected failure"));

    const response = await GET();

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ status: "unavailable" });
  });
});
