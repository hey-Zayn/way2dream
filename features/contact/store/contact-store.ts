"use client";

import { create } from "zustand";
import { getContactApiError, submitContact } from "@/features/contact/api/contact-api";
import type { ContactInput } from "@/features/contact/schemas/contact-schema";
import type { ContactField, ContactFieldErrors, ContactSubmitStatus } from "@/features/contact/types/contact-types";
import { tryCatch } from "@/lib/async/try-catch";

type ContactStore = {
  fields: ContactInput;
  status: ContactSubmitStatus;
  message?: string;
  fieldErrors: ContactFieldErrors;
  setField: (field: ContactField, value: string) => void;
  submit: () => Promise<void>;
  reset: () => void;
};

const initialFields: ContactInput = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

export const useContactStore = create<ContactStore>((set, get) => ({
  fields: initialFields,
  status: "idle",
  fieldErrors: {},
  setField: (field, value) => set((state) => ({
    fields: { ...state.fields, [field]: value },
    status: "idle",
    message: undefined,
    fieldErrors: { ...state.fieldErrors, [field]: undefined },
  })),
  submit: async () => {
    set({ status: "submitting", message: undefined, fieldErrors: {} });

    const result = await tryCatch(submitContact(get().fields));

    if (result.error) {
      const apiError = getContactApiError(result.error);
      set({
        status: "error",
        message: apiError?.message ?? "We couldn’t send your message right now. Please try again.",
        fieldErrors: apiError?.fieldErrors ?? {},
      });
      return;
    }

    if (result.data === null) {
      set({ status: "error", message: "We couldn’t send your message right now. Please try again." });
      return;
    }

    if (!result.data.ok) {
      set({ status: "error", message: result.data.message, fieldErrors: result.data.fieldErrors ?? {} });
      return;
    }

    set({ status: "success", message: result.data.message });
  },
  reset: () => set({ fields: initialFields, status: "idle", message: undefined, fieldErrors: {} }),
}));
