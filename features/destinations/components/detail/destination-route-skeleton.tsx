import { Section } from "@/components/ui/section";

export function DestinationRouteSkeleton() {
  return (
    <main aria-busy="true" aria-label="Loading destination guidance">
      <Section tone="soft" className="min-h-[60svh]">
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <div className="mx-auto h-5 w-32 animate-pulse rounded-pill bg-border/60" />
          <div className="mx-auto h-14 w-3/4 animate-pulse rounded-card bg-border/60" />
          <div className="mx-auto h-5 w-full max-w-2xl animate-pulse rounded-pill bg-border/60" />
        </div>
      </Section>
    </main>
  );
}
