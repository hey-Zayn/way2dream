import axios from "axios";
import type {
  BookingApiBody,
  BookingFormValues,
  AvailableSlot,
  AvailabilityApiResponse,
} from "@/features/booking/types";

export async function createAppointment(values: BookingFormValues) {
  const response = await axios.post<BookingApiBody>("/api/appointments", values, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
}

export async function fetchAvailability(date: string, signal: AbortSignal): Promise<AvailableSlot[]> {
  const response = await axios.get<AvailabilityApiResponse>("/api/appointments/availability", {
    params: { date },
    signal,
  });
  if (!response.data.ok) throw new Error("Availability unavailable.");
  return response.data.slots ?? [];
}

export function getBookingApiError(error: unknown) {
  return axios.isAxiosError<BookingApiBody>(error) ? (error.response?.data ?? null) : null;
}

export function getBookingApiStatus(error: unknown) {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}
