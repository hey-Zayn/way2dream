import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { listDestinations } from "@/features/destinations";
import { listServices } from "@/features/services";

const publicRoutes = ["/", "/services", "/visas", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = publicRoutes.map((path) => ({
    url: new URL(path, env.NEXT_PUBLIC_SITE_URL).toString(),
  }));
  const services = listServices().map((service) => ({
    url: new URL(`/services/${service.slug}`, env.NEXT_PUBLIC_SITE_URL).toString(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const destinations = listDestinations()
    .filter((destination) => destination.status === "published")
    .map((destination) => ({
      url: new URL(`/visas/${destination.slug}`, env.NEXT_PUBLIC_SITE_URL).toString(),
      lastModified: destination.lastReviewed,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [...routes, ...services, ...destinations];
}
