import type { ProjectInput } from "../schema";

// kahakresidency.com did not answer on 2026-12-28: no link until it is back online.
export default {
  id: "kahak-residency",
  title: "Kahak Residency",
  summary: "Plateforme de location de véhicules et de logements.",
  context: "employer",
  organization: "2SI-Inc SA",
  period: { start: "2023-02", end: "2024-02" },
  role: "Développement du frontend Angular",
  technologies: ["Angular", "Laravel"],
} satisfies ProjectInput;
