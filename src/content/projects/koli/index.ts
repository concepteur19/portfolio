import type { ProjectInput } from "../schema";
import capture from "./capture-mobile.png";
import sketch from "./sketch.svg";

// Written from the code of both public repositories (their READMEs are framework templates).
// Period from the commit history (2025-07 to 2025-09): à confirmer.
// The capture runs the app locally on demonstration data (fictitious trips and user).
export default {
  id: "koli",
  title: "Koli",
  summary:
    "Voyageurs et expéditeurs de colis : le voyageur annonce ses kilos libres, l'expéditeur trouve un trajet et le contacte sur WhatsApp.",
  context: "personal",
  period: { start: "2025-07", end: "2025-09" },
  role: "Serveur et branchement de l'application sur le serveur, en équipe de deux",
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
    { type: "code-backend", url: "https://github.com/haku-studio/Koli_Backend" },
    { type: "code-frontend", url: "https://github.com/haku-studio/Kolim" },
  ],
  images: [
    {
      image: capture,
      alt: "Écran d'accueil de Koli sur mobile : quatre trajets au départ de Douala avec les kilos disponibles et le prix au kilo",
      caption: "Données de démonstration",
      format: "mobile",
    },
  ],
  caseStudy: {
    context:
      "Envoyer un colis entre deux villes passe souvent par un voyageur qui a de la place dans ses bagages, trouvé de bouche à oreille.",
    problem:
      "Il manquait un endroit où les voyageurs annoncent leur trajet et où les expéditeurs trouvent quelqu'un de fiable sur le bon itinéraire.",
    role: "J'ai écrit seul le serveur. Côté application, j'ai mis en place la connexion et branché les écrans sur le serveur, pendant qu'un autre développeur faisait le design et les composants.",
    solution: [
      "Le voyageur publie son trajet : départ, arrivée, dates, kilos disponibles et prix au kilo.",
      "L'expéditeur cherche un trajet et envoie une demande d'envoi.",
      "Connexion avec un compte Google.",
      "L'échange se termine sur WhatsApp, là où les gens discutent déjà.",
      "Un serveur protégé contre les abus : vérification des données reçues et nombre de requêtes limité.",
    ],
    results:
      "Une première version complète : connexion, publication de trajets, recherche et demandes d'envoi.",
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : un trajet entre deux villes, un colis et un message pour contacter le voyageur",
    approved: true,
  },
} satisfies ProjectInput;
