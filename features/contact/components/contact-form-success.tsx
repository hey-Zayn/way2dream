import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactFormSuccess({ message, reset }: { message: string; reset: () => void }) {
  return (
    <div tabIndex={-1} autoFocus className="flex min-h-72 flex-col items-start justify-center gap-5 rounded-card bg-surface-soft p-6 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-10">
      <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
      <div><h2 className="font-heading text-h3 font-semibold text-heading">Message sent</h2><p className="mt-3 text-base leading-relaxed text-body">{message}</p></div>
      <Button type="button" variant="secondary" onClick={reset}>Send another message</Button>
    </div>
  );
}
