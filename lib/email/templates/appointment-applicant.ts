import { escapeHtml } from "./escape";

export function appointmentApplicantTemplate(data: {
  reference: string;
  fullName: string;
  date: string;
  time: string;
  type: string;
  contact: string;
  phone: string;
  email: string;
}) {
  const safe = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, escapeHtml(value)]));
  return {
    text: `Hello ${data.fullName},\n\nYour appointment request (${data.reference}) has been received. We will confirm it by your preferred contact method.\n\nDate: ${data.date}\nTime: ${data.time} PKT\nType: ${data.type}\n\nPlease prepare your travel purpose, destination, visa history, and any relevant questions.\n\nContact: ${data.email} | ${data.phone}`,
    html: `<div style="color:#12304a;font-family:Arial,sans-serif"><h2>Your Way2Dream appointment request</h2><p>Hello ${safe.fullName},</p><p>Your request <strong>${safe.reference}</strong> has been received. It is a REQUEST; we will confirm it by your preferred contact method.</p><p><strong>Date:</strong> ${safe.date}<br><strong>Time:</strong> ${safe.time} PKT<br><strong>Type:</strong> ${safe.type}</p><h3>What to prepare</h3><ul><li>Your travel purpose and destination</li><li>Your visa history</li><li>Your questions and relevant background</li></ul><p>Contact us at ${safe.email} or ${safe.phone}.</p></div>`,
  };
}
