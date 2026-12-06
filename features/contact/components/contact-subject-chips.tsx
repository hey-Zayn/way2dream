"use client";

import { Button } from "@/components/ui/button";

const subjects = ["Visit visa", "Business visa", "Family visa", "Interview preparation", "Other"] as const;

export function ContactSubjectChips({ value, setField }: { value: string; setField: (field: "subject", value: string) => void }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2" aria-label="Subject suggestions">
      {subjects.map((subject) => <Button key={subject} type="button" size="sm" variant={value === subject ? "primary" : "secondary"} onClick={() => setField("subject", subject)}>{subject}</Button>)}
    </div>
  );
}
