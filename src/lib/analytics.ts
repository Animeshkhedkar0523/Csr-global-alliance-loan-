"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: "lead_submitted" | "call_click" | "whatsapp_click" | "emi_calculated",
  params?: Record<string, string | number>
) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
    if (typeof window.fbq === "function") {
      const fbEvent =
        eventName === "lead_submitted"
          ? "Lead"
          : eventName === "call_click" || eventName === "whatsapp_click"
          ? "Contact"
          : "CustomizeProduct";
      window.fbq("track", fbEvent, params || {});
    }
  } catch {
    // Ignore analytics errors if scripts blocked by adblockers
  }
}
