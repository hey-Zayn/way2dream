"use client";

import { useEffect } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { bookingSchema } from "@/features/booking/schemas/booking-schema";
import { stepFields } from "@/features/booking/data/step-fields";
import { useBookingSubmit } from "@/features/booking/hooks/use-booking-submit";
import { BookingWizardProvider, useBookingWizard } from "@/features/booking/hooks/use-booking-wizard";
import { BookingStepper } from "@/features/booking/components/booking-stepper";
import { BookingSuccess } from "@/features/booking/components/booking-success";
import { BookingStepContent } from "@/features/booking/components/booking-step-content";
import type { BookingFormValues, BookingInitialValues, BookingInput } from "@/features/booking/types";

export function BookingWizard({ initialValues }: { initialValues?: BookingInitialValues }) {
  return (
    <BookingWizardProvider>
      <BookingForm initialValues={initialValues} />
    </BookingWizardProvider>
  );
}

function BookingForm({ initialValues }: { initialValues?: BookingInitialValues }) {
  const methods = useForm<BookingFormValues, unknown, BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: {
      ...initialValues,
      travelers: initialValues?.travelers ?? 1,
      hasRefusal: initialValues?.hasRefusal ?? false,
      consent: false as true,
      website: "",
    },
  });
  const { state, dispatch } = useBookingWizard();
  const { formState, trigger, reset, clearErrors } = methods;
  const values = useWatch({ control: methods.control });
  const submit = useBookingSubmit(methods, dispatch);
  useEffect(() => {
    if (!formState.isDirty || state.status === "success") return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [formState.isDirty, state.status]);
  async function next() {
    clearErrors();
    if (state.currentStep === 6) {
      await submit();
      return;
    }
    if (await trigger(stepFields[state.currentStep])) dispatch({ type: "next" });
  }
  function resetWizard() {
    reset({
      ...initialValues,
      travelers: initialValues?.travelers ?? 1,
      hasRefusal: false,
      consent: false as true,
      website: "",
    });
    dispatch({ type: "reset" });
  }
  if (state.status === "success" && state.result) return <BookingSuccess result={state.result} onReset={resetWizard} />;
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void next();
        }}
        className="grid gap-7"
      >
        <input
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
          className="absolute -left-[9999px] h-px w-px opacity-0"
          {...methods.register("website")}
        />
        <BookingStepper current={state.currentStep} completed={state.completed} />
        <div aria-live="polite" className="sr-only">
          Step {state.currentStep} of 6
        </div>
        {state.status === "error" && state.message ? (
          <div role="alert" className="rounded-card bg-danger/10 p-4 text-sm font-medium text-danger">
            {state.message}
            {state.message.includes("connect") ? (
              <Button type="button" variant="link" className="ms-2 p-0" onClick={() => void submit()}>
                Retry
              </Button>
            ) : null}
          </div>
        ) : null}
        <BookingStepContent
          step={state.currentStep}
          values={values as BookingFormValues}
          onEdit={(step) => dispatch({ type: "go", step })}
        />
        <div className="sticky bottom-0 z-10 -mx-6 flex items-center justify-between gap-3 border-t border-border bg-card/95 px-6 py-4 backdrop-blur sm:static sm:mx-0 sm:px-0 sm:pb-0">
          <Button
            type="button"
            variant="ghost"
            disabled={state.currentStep === 1 || state.status === "submitting"}
            onClick={() => dispatch({ type: "back" })}
          >
            Back
          </Button>
          <Button type="submit" size="lg" disabled={state.status === "submitting"}>
            {state.status === "submitting" ? "Sending…" : state.currentStep === 6 ? "Send request" : "Continue"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
