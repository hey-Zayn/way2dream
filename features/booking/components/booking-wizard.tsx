"use client";

import { useEffect, useRef } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema } from "@/features/booking/schemas/booking-schema";
import { stepFields } from "@/features/booking/data/step-fields";
import { useBookingSubmit } from "@/features/booking/hooks/use-booking-submit";
import { BookingWizardProvider, useBookingWizard } from "@/features/booking/hooks/use-booking-wizard";
import { BookingStepper } from "@/features/booking/components/booking-stepper";
import { BookingSuccess } from "@/features/booking/components/booking-success";
import { BookingStepContent } from "@/features/booking/components/booking-step-content";
import { BookingWizardActions } from "@/features/booking/components/booking-wizard-actions";
import { BookingFormAlert } from "@/features/booking/components/booking-form-alert";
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
  const cardRef = useRef<HTMLDivElement>(null);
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
    const valid = await trigger(stepFields[state.currentStep], { shouldFocus: true });
    if (valid) dispatch({ type: "next" });
    else
      dispatch({
        type: "error",
        message: `Please fix ${Object.keys(methods.formState.errors).length} fields to continue.`,
        errorKind: "validation",
      });
  }
  useEffect(() => {
    if (state.currentStep === 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cardRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [state.currentStep]);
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
      <div ref={cardRef} className="min-w-0 rounded-card border border-border bg-card shadow-card">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void next();
          }}
          className="grid min-w-0"
        >
          <div aria-hidden="true" className="sr-only">
            <input tabIndex={-1} autoComplete="off" {...methods.register("website")} />
          </div>
          <div className="border-b border-border px-5 py-5 sm:px-8">
            <BookingStepper current={state.currentStep} completed={state.completed} />
          </div>
          <BookingFormAlert
            message={state.status === "error" ? state.message : undefined}
            errorKind={state.errorKind}
            onRetry={() => void submit()}
          />
          <div className="grid gap-y-6 px-5 py-6 sm:px-8 sm:py-8">
            <BookingStepContent
              step={state.currentStep}
              values={values as BookingFormValues}
              onEdit={(step) => dispatch({ type: "go", step })}
            />
          </div>
          <BookingWizardActions
            currentStep={state.currentStep}
            status={state.status}
            onBack={() => dispatch({ type: "back" })}
          />
        </form>
      </div>
    </FormProvider>
  );
}
