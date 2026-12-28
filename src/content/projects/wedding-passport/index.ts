import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

// Research Q1: no first names, places, dates, links or captures until a template version
// with fictitious data exists.
export default {
  id: "wedding-passport",
  title: "Passeport de mariage",
  summary:
    "Livret d'invitation en forme de passeport : billet QR par invité, RSVP, plan de table et contrôle des entrées par scanner.",
  context: "personal",
  period: { start: "2026-10" },
  role: "Conception et développement fullstack",
  technologies: ["React", "Vite", "Tailwind CSS", "Supabase", "Cloudflare Workers"],
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : un livret en forme de passeport, un billet avec un QR code et un téléphone qui valide l'entrée",
    approved: true,
  },
} satisfies ProjectInput;
