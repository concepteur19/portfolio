import type { ProjectInput } from "../schema";
import cards from "./capture-cartes.jpg";
import invitation from "./capture-invitation.jpg";
import booklet from "./capture-livret.jpg";
import sketch from "./sketch.svg";

// No public link. Captures come from the demo pages, run locally; Zobel approved showing
// the couple's photos (2026-12-31). The texts name neither the couple nor the place.
export default {
  id: "wedding-passport",
  title: "Passeport de mariage",
  summary:
    "Faire-part de mariage en forme de passeport : chaque invité répond en ligne et reçoit sa carte d'embarquement à QR code.",
  context: "personal",
  period: { start: "2026-10" },
  role: "Conception et développement fullstack",
  technologies: ["React", "Vite", "Tailwind CSS", "Supabase", "Cloudflare Workers"],
  images: [
    {
      image: booklet,
      alt: "Le livret ouvert : couverture bordeaux « Passeport de mariage » et première page avec la photo des mariés",
      format: "desktop",
    },
    {
      image: invitation,
      alt: "Confirmation de réponse sur mobile : photo des mariés et message « Présence confirmée »",
      format: "mobile",
    },
    {
      image: cards,
      alt: "Cartes d'embarquement de deux invités, avec leur QR code et leur table",
      format: "desktop",
    },
  ],
  caseStudy: {
    context:
      "Le faire-part prend la forme d'un passeport à feuilleter, et chaque invité reçoit sa propre carte d'embarquement pour la fête.",
    solution: [
      "Un livret en forme de passeport, à feuilleter en ligne ou à imprimer.",
      "Chaque invité répond en ligne et reçoit une carte d'embarquement avec son QR code et son numéro de table.",
      "Un plan de table pour placer les invités.",
      "Le jour de la fête, un téléphone scanne les QR codes à l'entrée.",
    ],
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : un livret en forme de passeport, un billet avec un QR code et un téléphone qui valide l'entrée",
    approved: true,
  },
} satisfies ProjectInput;
