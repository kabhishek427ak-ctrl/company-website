import { cacheLife } from "next/cache";

export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife({
    stale: 86_400,
    revalidate: 86_400,
    expire: 31_536_000,
  });

  return new Date().getFullYear();
}
