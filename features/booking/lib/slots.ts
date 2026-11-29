import { bookingConfig } from "@/config/booking";

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};
const dateAtUtc = (date: string) => new Date(`${date}T00:00:00Z`);

export function toStartsAt(date: string, time: string): Date {
  return new Date(`${date}T${time}:00${bookingConfig.utcOffset}`);
}

export function generateDaySlots(date: string): string[] {
  const day = dateAtUtc(date).getUTCDay() || 7;
  if (!bookingConfig.workingDays.includes(day as (typeof bookingConfig.workingDays)[number])) return [];
  const slots: string[] = [];
  for (
    let minutes = toMinutes(bookingConfig.dayStart);
    minutes < toMinutes(bookingConfig.dayEnd);
    minutes += bookingConfig.slotMinutes
  ) {
    slots.push(`${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`);
  }
  return slots;
}

export function isSlotBookable(date: string, time: string, now = new Date()): boolean {
  const appointment = dateAtUtc(date);
  const day = appointment.getUTCDay() || 7;
  const startsAt = toStartsAt(date, time);
  const maxDate = new Date(now.getTime() + bookingConfig.maxAdvanceDays * 24 * 60 * 60 * 1000);
  return (
    bookingConfig.workingDays.includes(day as (typeof bookingConfig.workingDays)[number]) &&
    generateDaySlots(date).includes(time) &&
    startsAt.getTime() >= now.getTime() + bookingConfig.minLeadHours * 60 * 60 * 1000 &&
    startsAt <= maxDate
  );
}
