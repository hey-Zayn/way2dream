import { memo } from "react";
import { DestinationCard } from "./destination-card";
import type { DestinationGridProps } from "../../types";

export const DestinationGrid = memo(function DestinationGrid({ destinations }: DestinationGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {destinations.map((destination) => (
        <DestinationCard key={destination.slug} destination={destination} />
      ))}
    </div>
  );
});
