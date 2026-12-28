import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

export default {
  id: "connecteur360",
  title: "Connecteur360",
  summary:
    "Plateforme d'investissement participatif pour les marchés canadien et camerounais : projets, investissements, paiements Stripe.",
  context: "freelance",
  organization: "Connecteur 360 inc.",
  period: { start: "2025-12", end: "2026-03" },
  role: "Conception et développement de l'API REST et de l'interface",
  technologies: ["Laravel", "React", "MySQL", "Redis", "Docker", "Stripe", "DeepL"],
  links: [{ type: "demo", url: "https://connecteur360.com" }],
  featured: { order: 2 },
  caseStudy: {
    context:
      "Connecteur 360 met en relation des porteurs de projets et des investisseurs au Canada et au Cameroun.",
    problem:
      "La plateforme devait gérer tout le cycle d'un investissement, entre deux devises et trois langues, avec un accès sécurisé et des identités vérifiées.",
    role: "J'ai conçu et développé l'API REST en Laravel et l'interface en React.",
    solution: [
      "Cycle de vie des projets et des investissements, paiements Stripe (checkout, webhooks, portefeuilles).",
      "Conversion de devises mise en cache avec Redis.",
      "Authentification Sanctum, double authentification par e-mail et vérification d'identité (KYC).",
      "Traduction automatique des contenus en français, anglais et espagnol avec l'API DeepL.",
    ],
    results: "Une plateforme en ligne pour les deux marchés.",
    learnings:
      "Intégrer des paiements fiables grâce aux webhooks, et concevoir une sécurité adaptée à des transactions financières.",
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : la page d'un projet avec sa barre de financement, une carte de paiement et deux textes traduits l'un vers l'autre",
    approved: true,
  },
} satisfies ProjectInput;
