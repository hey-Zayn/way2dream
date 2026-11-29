import { escapeHtml } from "./escape";

export type AppointmentEmailData = Record<string, string | number | boolean | null | undefined>;

export function maskCnic(value?: string | null) {
  return value ? `*****-*******-${value.slice(-1)}` : "Not provided";
}
export function maskPassport(value?: string | null) {
  return value ? `*****${value.slice(-4)}` : "Not provided";
}

export function appointmentAdminTemplate(data: AppointmentEmailData) {
  const rows = Object.entries(data)
    .map(
      ([key, value]) =>
        `<tr><th align="left">${escapeHtml(key)}</th><td>${escapeHtml(String(value ?? "Not provided"))}</td></tr>`,
    )
    .join("");
  return {
    text: Object.entries(data)
      .map(([key, value]) => `${key}: ${value ?? "Not provided"}`)
      .join("\n"),
    html: `<div style="color:#12304a;font-family:Arial,sans-serif"><h2>New appointment request</h2><table>${rows}</table><p>Full ID numbers are stored encrypted and are not included in email.</p></div>`,
  };
}
