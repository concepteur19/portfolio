import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

// Written from the code of both public repositories (their READMEs are framework templates).
// Period from the commit history (2025-07 to 2025-09): à confirmer.
export default {
  id: "koli",
  title: "Koli",
  summary:
    "Mise en relation de voyageurs et d'expéditeurs de colis : trajets avec kilos disponibles, demandes d'envoi et contact par WhatsApp.",
  context: "personal",
  period: { start: "2025-07", end: "2025-09" },
  role: "Développement du backend et de l'intégration frontend (authentification, appels API), en équipe de deux",
  technologies: [
    "NestJS",
    "TypeScript",
    "TypeORM",
    "MySQL",
    "React",
    "Vite",
    "TanStack Router",
    "TanStack Query",
    "Zustand",
    "Tailwind CSS",
  ],
  links: [
    { type: "code-backend", url: "https://github.com/haku-studio/koli_backend" },
    { type: "code-frontend", url: "https://github.com/haku-studio/kolim" },
  ],
  caseStudy: {
    context:
      "Envoyer un colis entre deux villes passe souvent par un voyageur qui a de la place dans ses bagages, trouvé de bouche à oreille.",
    problem:
      "Il manquait un endroit où les voyageurs annoncent leur trajet et les expéditeurs trouvent quelqu'un de fiable sur le bon itinéraire.",
    role: "J'ai écrit seul l'API NestJS. Sur le frontend, j'ai mis en place l'authentification et branché les écrans sur l'API, pendant qu'un autre développeur réalisait le design et les composants.",
    solution: [
      "Trajets publiés avec départ, arrivée, dates, kilos disponibles et prix au kilo ; recherche de trajets et demandes d'envoi sur un trajet.",
      "Connexion avec Google (OAuth 2.0) et jetons JWT, routes protégées.",
      "Bonnes pratiques de sécurité : helmet, CORS, validation des entrées et limitation du débit.",
      "Journalisation des requêtes, format de réponse uniforme et filtre d'exceptions.",
      "Frontend React avec TanStack Router et Query, état d'authentification avec Zustand, redirection vers WhatsApp pour finaliser l'échange.",
    ],
    results: "Un MVP fonctionnel de bout en bout : authentification, publication, recherche et demandes.",
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : un trajet entre deux villes, un colis et un message pour contacter le voyageur",
    approved: true,
  },
} satisfies ProjectInput;
