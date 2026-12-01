"use client";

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
import { bookingZonePadding } from "@/features/booking/lib/layout";
import { useBookingCard } from "@/features/booking/hooks/use-booking-card";
import { notifyToast } from "@/components/ui/sonner-notify";
import { BookingToaster } from "@/features/booking/components/booking-toaster";
import { bookingDefaultValues } from "@/features/booking/lib/form-default-values";

export function BookingWizard({ initialValues }: { initialValues?: BookingInitialValues }) {
  return (
    <>
      <BookingWizardProvider>
        <BookingForm initialValues={initialValues} />
      </BookingWizardProvider>
      <BookingToaster />
    </>
  );
}

function BookingForm({ initialValues }: { initialValues?: BookingInitialValues }) {
  const methods = useForm<BookingFormValues, unknown, BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: bookingDefaultValues(initialValues),
  });
  const { state, dispatch } = useBookingWizard();
  const { formState, trigger, reset, clearErrors } = methods;
  const values = useWatch({ control: methods.control });
  const resetForm = () => reset(bookingDefaultValues(initialValues));
  const submit = useBookingSubmit(methods, dispatch, resetForm);
  const cardRef = useBookingCard(formState.isDirty, state.status, state.currentStep);
  async function next() {
    clearErrors();
    if (state.currentStep === 6) {
      await submit();
      return;
    }
    const valid = await trigger(stepFields[state.currentStep], { shouldFocus: true });
    if (valid) dispatch({ type: "next" });
    else {
      const message = `Please fix ${Object.keys(methods.formState.errors).length} fields to continue.`;
      dispatch({
        type: "error",
        message,
        errorKind: "validation",
      });
      notifyToast("error", message);
    }
  }
  function resetWizard() {
    resetForm();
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
          <div className={`border-b border-border py-5 sm:py-6 ${bookingZonePadding}`}>
            <BookingStepper
              current={state.currentStep}
              completed={state.completed}
              onStepClick={(step) => dispatch({ type: "go", step })}
            />
          </div>
          <BookingFormAlert
            message={state.status === "error" ? state.message : undefined}
            errorKind={state.errorKind}
            onRetry={() => void submit()}
          />
          <div className={`grid gap-y-6 py-6 sm:py-8 lg:py-10 ${bookingZonePadding}`}>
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
