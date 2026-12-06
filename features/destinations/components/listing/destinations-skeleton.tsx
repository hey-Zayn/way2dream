export function DestinationsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="h-96 animate-pulse rounded-card bg-surface-soft" />
      ))}
    </div>
  );
}
