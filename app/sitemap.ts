import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { listDestinations } from "@/features/destinations";

const publicRoutes = ["/", "/visas", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = publicRoutes.map((path) => ({
    url: new URL(path, env.NEXT_PUBLIC_SITE_URL).toString(),
  }));
  const destinations = listDestinations()
    .filter((destination) => destination.status === "published")
    .map((destination) => ({
      url: new URL(`/visas/${destination.slug}`, env.NEXT_PUBLIC_SITE_URL).toString(),
      lastModified: destination.lastReviewed,
      changeFrequency: "monthly" as const,
      priority: destination.popular ? 0.8 : 0.6,
    }));

  return [...routes, ...destinations];
}
