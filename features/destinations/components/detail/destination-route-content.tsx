import { notFound } from "next/navigation";
import { DestinationPage } from "./destination-page";
import { DestinationStub } from "./destination-stub";
import { getDestination, getRelated } from "../../lib/get-destinations";
import type { DestinationRouteContentProps } from "../../types";

export async function DestinationRouteContent({ params }: DestinationRouteContentProps) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();
  const related = getRelated(destination.slug);
  const canonical = `/visas/${destination.slug}`;

  return destination.status === "published" ? (
    <DestinationPage destination={destination} related={related} canonical={canonical} />
  ) : (
    <DestinationStub destination={destination} related={related} />
  );
}
