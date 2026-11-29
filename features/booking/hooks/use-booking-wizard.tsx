"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { BookingResult, BookingStep, SubmitStatus } from "@/features/booking/types";

type WizardState = {
  currentStep: BookingStep;
  completed: BookingStep[];
  status: SubmitStatus;
  result?: BookingResult;
  message?: string;
  availabilityVersion: number;
};
export type WizardAction =
  | { type: "next" }
  | { type: "back" }
  | { type: "go"; step: BookingStep }
  | { type: "submit" }
  | { type: "success"; result: BookingResult }
  | { type: "error"; message: string }
  | { type: "refreshAvailability" }
  | { type: "reset" };
const initialState: WizardState = { currentStep: 1, completed: [], status: "idle", availabilityVersion: 0 };

function reducer(state: WizardState, action: WizardAction): WizardState {
  if (action.type === "next")
    return {
      ...state,
      currentStep: Math.min(6, state.currentStep + 1) as BookingStep,
      completed: [...new Set([...state.completed, state.currentStep])],
    };
  if (action.type === "back") return { ...state, currentStep: Math.max(1, state.currentStep - 1) as BookingStep };
  if (action.type === "go") return { ...state, currentStep: action.step };
  if (action.type === "submit") return { ...state, status: "submitting", message: undefined };
  if (action.type === "success") return { ...state, status: "success", result: action.result, message: undefined };
  if (action.type === "error") return { ...state, status: "error", message: action.message };
  if (action.type === "refreshAvailability") return { ...state, availabilityVersion: state.availabilityVersion + 1 };
  return initialState;
}

const WizardContext = createContext<{ state: WizardState; dispatch: React.Dispatch<WizardAction> } | null>(null);

export function BookingWizardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <WizardContext.Provider value={{ state, dispatch }}>{children}</WizardContext.Provider>;
}

export function useBookingWizard() {
  const context = useContext(WizardContext);
  if (!context) throw new Error("useBookingWizard must be used inside BookingWizardProvider.");
  return context;
}
