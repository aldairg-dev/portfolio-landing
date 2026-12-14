"use client";

type PlausibleEventOptions = {
  props?: Record<string, string | number | boolean>;
};

declare global {
  interface Window {
    plausible?: (eventName: string, options?: PlausibleEventOptions) => void;
  }
}

export function trackEvent(
  eventName: string,
  props?: PlausibleEventOptions["props"],
) {
  if (typeof window !== "undefined") {
    window.plausible?.(eventName, props ? { props } : undefined);
  }
}
