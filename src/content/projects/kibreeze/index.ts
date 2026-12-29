import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

// Captures are added when Zobel provides them.
export default {
  id: "kibreeze",
  title: "Kibreeze",
  summary:
    "Site touristique bilingue de Kribi qui transforme la visite en demande de réservation, avec panier de séjour et devis par WhatsApp.",
  context: "freelance",
  organization: "Breezy Groupe",
  period: { start: "2026-09", end: "2026-10" },
  role: "Conception et livraison en autonomie, du recueil des besoins à la mise en production",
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
  featured: { order: 1, note: "conçu et livré seul, du besoin à la prod" },
  caseStudy: {
    context:
      "Breezy Groupe propose des séjours à Kribi : expériences, hébergements, formules et location de véhicules. Les demandes arrivaient surtout par messages, sans vue d'ensemble du séjour souhaité.",
    problem:
      "Il fallait un site bilingue qui présente toute l'offre et transforme la visite en demande de réservation exploitable, sans imposer de paiement en ligne.",
    role: "J'ai mené le projet seul, du recueil des besoins à la mise en production : conception, développement, tests et déploiement.",
    solution: [
      "Site bilingue (français et anglais) en Astro et Preact, avec plus de 30 expériences, des hébergements, des formules et la location de véhicules.",
      "Panier de séjour avec estimation du prix en FCFA et en euros, puis envoi de l'itinéraire complet par WhatsApp pour obtenir un devis.",
      "Chaîne qualité automatisée avec GitHub Actions : lint, typage, tests unitaires (Vitest) et de bout en bout (Playwright), audits d'accessibilité axe et de performance Lighthouse.",
      "Image Docker nginx et déploiement sur Cloudflare Pages.",
    ],
    results:
      "Un site en ligne qui regroupe toute l'offre et envoie au client un itinéraire complet, prêt à chiffrer.",
    learnings:
      "Porter seul un projet client de bout en bout : cadrer le besoin, arbitrer le périmètre et garder une chaîne qualité stricte jusqu'à la livraison.",
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : une liste de séjours, un panier, puis le panier envoyé dans une conversation WhatsApp",
    annotation: "le panier part sur WhatsApp",
    approved: true,
  },
} satisfies ProjectInput;
