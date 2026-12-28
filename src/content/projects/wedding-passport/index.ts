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
  // Proposed sketch (spec 004): shown once Zobel validates it with approved: true.
  illustration: {
    image: sketch,
    alt: "Croquis : un livret en forme de passeport, un billet avec un QR code et un téléphone qui valide l'entrée",
  },
} satisfies ProjectInput;
