"use client";

import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const questions = [
  { id: "purpose", label: "What best describes your next journey?", options: ["Visit family or friends", "Study abroad", "Work or business", "I am still exploring"] },
  { id: "readiness", label: "Where are you in your preparation?", options: ["Just getting started", "Collecting documents", "Ready for a review", "Previously refused"] },
] as const;

export function EligibilityChecker() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const complete = step >= questions.length;
  const question = questions[step];

  function choose(option: string) {
    if (!question) return;
    setAnswers((current) => ({ ...current, [question.id]: option }));
  }

  return (
    <div className="rounded-sm border border-border bg-background p-6 shadow-sm sm:p-8">
      {!complete && question ? (
        <>
          <div className="flex items-center justify-between gap-4 text-sm text-body">
            <span>Question {step + 1} of {questions.length}</span>
            <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="mt-3 h-1 rounded-full bg-surface-soft" aria-hidden="true">
            <div className="h-1 rounded-full bg-primary transition-[width] duration-300" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
          </div>
          <h3 className="mt-8 font-heading text-2xl font-semibold text-heading">{question.label}</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {question.options.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={answers[question.id] === option}
                onClick={() => choose(option)}
                className="min-h-12 rounded-sm border border-border px-4 text-left text-sm font-medium text-body transition-colors hover:border-primary hover:text-primary aria-pressed:border-primary aria-pressed:bg-surface-soft aria-pressed:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {option}
              </button>
            ))}
          </div>
          <div className="mt-8 flex justify-between gap-3">
            <button type="button" disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-body transition-colors hover:text-primary disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <ArrowLeft className="size-4" aria-hidden="true" /> Back
            </button>
            <button type="button" disabled={!answers[question.id]} onClick={() => setStep((value) => value + 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              Next <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </>
      ) : (
        <div className="text-center">
          <CheckCircle2 className="mx-auto size-10 text-primary" aria-hidden="true" />
          <h3 className="mt-5 font-heading text-2xl font-semibold text-heading">You have a starting point.</h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-body">A short conversation can turn these answers into a more useful preparation plan.</p>
          <a href="#appointment" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Book a profile assessment <ArrowRight className="size-4" aria-hidden="true" /></a>
        </div>
      )}
    </div>
  );
}
