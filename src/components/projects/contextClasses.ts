import type { ProjectContext } from "@/content/projects/load";

// Context chips (spec 004, FR-012). Classes are written in full so Tailwind generates them;
// the colours are tokens of src/styles/globals.css, checked by tokens.test.ts.
export const contextClasses: Record<ProjectContext, string> = {
  "orange-cameroun": "bg-context-orange-cameroun-bg text-context-orange-cameroun-fg",
  employer: "bg-context-employer-bg text-context-employer-fg",
  client: "bg-context-client-bg text-context-client-fg",
  freelance: "bg-context-freelance-bg text-context-freelance-fg",
  personal: "bg-context-personal-bg text-context-personal-fg",
  challenge: "bg-context-challenge-bg text-context-challenge-fg",
};
