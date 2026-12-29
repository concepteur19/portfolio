import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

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
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : une maison et une voiture reliées à un calendrier de réservation",
    approved: true,
  },
} satisfies ProjectInput;
