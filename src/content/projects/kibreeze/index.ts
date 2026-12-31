import type { ProjectInput } from "../schema";
import capture from "./capture.jpg";
import sketch from "./sketch.svg";

export default {
  id: "kibreeze",
  title: "Kibreeze",
  summary:
    "Site bilingue d'une agence de séjours à Kribi : le visiteur compose son séjour et l'envoie sur WhatsApp pour recevoir un devis.",
  context: "freelance",
  organization: "Breezy Groupe",
  period: { start: "2026-09", end: "2026-10" },
  role: "Conçu et livré seul, du recueil des besoins à la mise en ligne",
  technologies: [
    "Astro",
    "Preact",
    "TypeScript",
    "Tailwind CSS",
    "Zod",
    "Vitest",
    "Playwright",
    "Docker",
    "nginx",
    "GitHub Actions",
    "Cloudflare Pages",
  ],
  links: [{ type: "demo", url: "https://tks-web-1h2.pages.dev" }],
  images: [
    {
      image: capture,
      alt: "Page d'accueil de Kibreeze : coucher de soleil sur l'eau à Kribi et accès aux expériences",
      format: "desktop",
    },
  ],
  featured: { order: 1, note: "conçu et livré seul, du besoin à la prod" },
  caseStudy: {
    context:
      "Breezy Groupe organise des séjours à Kribi : excursions, hébergements, formules et location de véhicules. Les clients écrivaient surtout par message, et l'équipe reconstituait leur séjour à la main.",
    problem:
      "L'agence voulait un site en français et en anglais qui présente toute son offre et lui envoie des demandes complètes, sans paiement en ligne.",
    role: "J'ai mené le projet seul : recueil des besoins, conception, développement, tests et mise en ligne.",
    solution: [
      "Plus de 30 expériences, des hébergements, des formules et des véhicules, en français et en anglais.",
      "Un panier de séjour qui estime le prix en FCFA et en euros.",
      "Le panier part sur WhatsApp avec l'itinéraire complet, et l'agence répond par un devis.",
      "Des tests automatiques à chaque modification : affichage, accessibilité et vitesse de chargement.",
    ],
    results:
      "L'agence reçoit des demandes complètes, prêtes à chiffrer, au lieu de messages à reconstituer.",
    learnings:
      "Mener seul un projet client : cadrer le besoin, choisir ce qui entre dans la première version et livrer un site testé.",
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : une liste de séjours, un panier, puis le panier envoyé dans une conversation WhatsApp",
    annotation: "le panier part sur WhatsApp",
    approved: true,
  },
} satisfies ProjectInput;
