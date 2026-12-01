"use client";

import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner, toast } from "sonner";

type ToastEvent = CustomEvent<{ kind: "error" | "success"; message: string }>;

export function Toaster() {
  useEffect(() => {
    const handleToast = (event: Event) => {
      const { kind, message } = (event as ToastEvent).detail;
      toast[kind](message);
    };
    window.addEventListener("way2dream:toast", handleToast);
    return () => window.removeEventListener("way2dream:toast", handleToast);
  }, []);

  return <Sonner closeButton position="top-right" richColors />;
}

export function mountToaster() {
  if (typeof document === "undefined") return undefined;
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  root.render(<Toaster />);
  return () => {
    root.unmount();
    host.remove();
  };
}
