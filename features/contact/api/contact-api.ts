import axios from "axios";
import type { ContactInput } from "@/features/contact/schemas/contact-schema";
import type { ContactApiResponse } from "@/features/contact/types/contact-types";

export async function submitContact(input: ContactInput) {
  const response = await axios.post<ContactApiResponse>("/api/contact", input, {
    headers: { "Content-Type": "application/json" },
  });

  return response.data;
}

export function getContactApiError(error: unknown): ContactApiResponse | null {
  if (!axios.isAxiosError<ContactApiResponse>(error)) {
    return null;
  }

  return error.response?.data ?? null;
}
