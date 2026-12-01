import { escapeHtml } from "./escape";

export type AppointmentEmailData = Record<string, string | number | boolean | null | undefined>;
export type AppointmentEmailSections = Record<string, AppointmentEmailData>;

export function maskCnic(value?: string | null) {
  return value ? `*****-*******-${value.slice(-1)}` : "Not provided";
}
export function maskPassport(value?: string | null) {
  return value ? `*****${value.slice(-4)}` : "Not provided";
}

export function appointmentAdminTemplate(sections: AppointmentEmailSections) {
  const entries = Object.entries(sections);
  const rows = entries
    .map(
      ([section, data]) =>
        `<tr><th colspan="2" align="left">${escapeHtml(section)}</th></tr>${Object.entries(data)
          .map(
            ([key, value]) =>
              `<tr><th align="left">${escapeHtml(key)}</th><td>${escapeHtml(String(value ?? "Not provided"))}</td></tr>`,
          )
          .join("")}`,
    )
    .join("");
  return {
    text: entries
      .map(
        ([section, data]) =>
          `${section}\n${Object.entries(data)
            .map(([key, value]) => `${key}: ${value ?? "Not provided"}`)
            .join("\n")}`,
      )
      .join("\n\n"),
    html: `<div style="color:#12304a;font-family:Arial,sans-serif"><h2>New appointment request</h2><table>${rows}</table><p>Full ID numbers are stored encrypted and are not included in email.</p></div>`,
  };
}
