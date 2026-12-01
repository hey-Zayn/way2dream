import { useEffect, useRef } from "react";

export function StepHeading({ step, title, description }: { step: number; title: string; description: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);
  return (
    <div className="grid gap-2">
      <p className="sr-only">Step {step} of 6</p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="scroll-mt-24 font-heading text-h3 font-semibold leading-tight tracking-tight text-heading focus:outline-none"
      >
        {title}
      </h2>
      <p className="max-w-prose text-base leading-relaxed text-body">{description}</p>
    </div>
  );
}
