import { format, isSameDay, startOfDay } from "date-fns";
import { bookingConfig } from "@/config/booking";

export function toDateKey(date: Date) {
  return format(date, "yyyy-MM-dd");
}

export function formatDateLong(date: Date | string) {
  return format(typeof date === "string" ? new Date(`${date}T00:00:00`) : date, "EEEE, d MMMM yyyy");
}

export function getBookingDateBounds(now = new Date()) {
  const today = startOfDay(now);
  const latest = new Date(today);
  latest.setDate(latest.getDate() + bookingConfig.maxAdvanceDays);
  return { today, latest };
}

export function isBookingDateDisabled(date: Date, now = new Date()) {
  const { today, latest } = getBookingDateBounds(now);
  return date.getDay() === 0 || date < today || date > latest;
}

export function isSameBookingDate(left: Date, right: Date) {
  return isSameDay(left, right);
}
