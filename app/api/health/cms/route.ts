import {
  fetchStrapiRequest,
  StrapiConfigurationError,
  StrapiUnavailableError,
  StrapiUpstreamError,
} from "@/lib/strapi/client";

export async function GET() {
  try {
    await fetchStrapiRequest("/api/services?pagination[pageSize]=1");

    return Response.json({ status: "ok" });
  } catch (error) {
    if (
      error instanceof StrapiConfigurationError ||
      error instanceof StrapiUnavailableError
    ) {
      return Response.json({ status: "unavailable" }, { status: 503 });
    }

    if (error instanceof StrapiUpstreamError) {
      return Response.json({ status: "unavailable" }, { status: 502 });
    }

    return Response.json({ status: "unavailable" }, { status: 500 });
  }
}
