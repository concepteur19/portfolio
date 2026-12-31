import type { ProjectView } from "@/content/projects/load";

// Named events of spec 003 (contracts/analytics-events.md). Only this module and
// Analytics.tsx know the measurement service: changing it touches this folder alone.
export const ORIGINS = ["accueil", "projets", "a-propos", "projet", "navigation", "pied-de-page"] as const;
export type Origin = (typeof ORIGINS)[number];

export type ContactChannel = "email" | "github" | "linkedin" | "x";
type LinkType = ProjectView["links"][number]["type"];

export type AnalyticsEvent =
  | { name: "projet-ouvert"; projet: string; origine: Origin }
  | { name: "cv-telecharge"; origine: Origin }
  | { name: "contact"; canal: ContactChannel; origine: Origin }
  | { name: "lien-projet"; projet: string; type: LinkType };

export const EVENT_NAMES = ["projet-ouvert", "cv-telecharge", "contact", "lien-projet"] as const satisfies readonly AnalyticsEvent["name"][];

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string>) => void };
  }
}

// Sends the event and returns at once: never awaited, never prevents the navigation.
// Without the script (blocked, not loaded, local build) it does nothing (FR-019).
export function track(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;
  const { name, ...data } = event;
  try {
    window.umami?.track(name, data as Record<string, string>);
  } catch {
    // Measurement must never break the site.
  }
}
