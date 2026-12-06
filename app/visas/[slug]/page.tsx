import type { Metadata } from "next";
import { Suspense } from "react";
import {
  DestinationRouteContent,
  DestinationRouteSkeleton,
  getDestination,
  listDestinations,
} from "@/features/destinations";

type DestinationParams = { slug: string };

export function generateStaticParams(): DestinationParams[] {
  return listDestinations().map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: { params: Promise<DestinationParams> }): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return {};
  const published = destination.status === "published";
  const title = destination.seo?.title ?? `${destination.name} Visa Guidance | Way2Dream`;
  const description =
    destination.seo?.description ?? `Explore Way2Dream guidance for your ${destination.name} visa plans.`;
  return {
    title,
    description,
    alternates: { canonical: `/visas/${destination.slug}` },
    robots: published ? undefined : { index: false, follow: true },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/visas/${destination.slug}`,
      ...(destination.heroImage ? { images: [{ url: destination.heroImage, alt: destination.heroImageAlt ?? "" }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function DestinationRoute({ params }: { params: Promise<DestinationParams> }) {
  return (
    <Suspense fallback={<DestinationRouteSkeleton />}>
      <DestinationRouteContent params={params} />
    </Suspense>
  );
}
