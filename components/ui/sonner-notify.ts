"use client";

export function notifyToast(kind: "error" | "success", message: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("way2dream:toast", { detail: { kind, message } }));
}
