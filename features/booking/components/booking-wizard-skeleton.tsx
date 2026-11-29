export function BookingWizardSkeleton() {
  return (
    <div
      aria-label="Loading appointment form"
      className="min-h-[42rem] rounded-card border border-border bg-card shadow-card"
    >
      <div className="grid gap-6 px-5 py-5 sm:px-8">
        <div className="h-10 animate-pulse rounded-pill bg-surface-soft" />
        <div className="h-8 w-2/3 animate-pulse rounded-pill bg-surface-soft" />
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-12 animate-pulse rounded-pill bg-surface-soft" />
          ))}
        </div>
      </div>
    </div>
  );
}
