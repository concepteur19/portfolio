import type { ProjectInput } from "../schema";
import capture from "./capture.jpg";
import sketch from "./sketch.svg";

export default {
  id: "connecteur360",
  title: "Connecteur360",
  summary:
    "Plateforme d'investissement entre le Canada et le Cameroun : des porteurs présentent leurs projets, des investisseurs les financent en ligne.",
  context: "freelance",
  organization: "Connecteur 360 inc.",
  period: { start: "2025-12", end: "2026-03" },
  role: "Conception et développement du serveur et de l'interface",
  technologies: ["Laravel", "React", "MySQL", "Redis", "Docker", "Stripe", "DeepL"],
  links: [{ type: "demo", url: "https://connecteur360.com" }],
  images: [
    {
      image: capture,
      alt: "Page d'accueil de Connecteur360 : l'accroche de la plateforme et les boutons pour explorer les opportunités ou rejoindre la communauté",
      format: "desktop",
    },
  ],
  featured: { order: 2 },
  caseStudy: {
    context:
      "Connecteur 360 met en relation des porteurs de projets et des investisseurs au Canada et au Cameroun.",
    problem:
      "Un investissement devait se faire entièrement sur la plateforme, du choix du projet jusqu'au paiement, dans deux devises et trois langues, avec des comptes protégés et des identités vérifiées.",
    role: "J'ai conçu et développé le serveur (Laravel) et l'interface (React).",
    solution: [
      "Présentation des projets, suivi des investissements et paiement par carte avec Stripe.",
      "Conversion automatique entre les devises.",
      "Connexion confirmée par un code envoyé par e-mail et vérification de l'identité des investisseurs.",
      "Traduction automatique des contenus en français, en anglais et en espagnol.",
    ],
    results: "La plateforme est en ligne et sert les deux marchés.",
    learnings:
      "Avec de l'argent en jeu, j'ai appris à ne valider un paiement qu'à la confirmation du prestataire et à penser la sécurité dès le départ.",
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : la page d'un projet avec sa barre de financement, une carte de paiement et deux textes traduits l'un vers l'autre",
    approved: true,
  },
} satisfies ProjectInput;
