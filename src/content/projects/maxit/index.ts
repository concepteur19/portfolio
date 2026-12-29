import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

// Confidential (constitution, principle VII): product-level description only, no link,
// no figure, no internal tooling. Captures need approved: true and Zobel's validation.
export default {
  id: "maxit",
  title: "Mini apps et WebViews MaxIt",
  summary:
    "Mini apps et WebViews de la super app MaxIt d'Orange Cameroun : offre jeunes, résultats d'examens et offres commerciales.",
  context: "orange-cameroun",
  organization: "Orange Cameroun (mission INGSi, Sprint Pay)",
  period: { start: "2025-09" },
  role: "Développeur d'applications fullstack : frontend des mini apps, WebViews commerciales, mises en production et supervision",
  technologies: [
    "Taro",
    "React",
    "TypeScript",
    "MobX",
    "Jest",
    "ASP.NET Core",
    "Kubernetes",
    "OpenShift",
    "Grafana",
  ],
  caseStudy: {
    context:
      "Orange Cameroun propose une partie de ses services dans MaxIt, sa super app utilisée par des millions de clients. Les offres et les parcours y sont livrés sous forme de mini apps et de WebViews intégrées.",
    problem:
      "Chaque offre doit être livrée vite, rester fiable avec un fort volume de souscriptions et respecter les exigences de sécurité et de protection des données des mini apps.",
    role: "En mission pour INGSi (Sprint Pay) à la Digital Factory, je développe le frontend des mini apps, je fais évoluer les WebViews commerciales et je prépare les mises en production avec l'équipe d'exploitation.",
    solution: [
      "Mini apps en Taro, React et TypeScript, avec une couche API typée sur les contrats backend.",
      "Paiements par Orange Money, crédit ou points, y compris les paiements asynchrones (en attente, succès, échec).",
      "Migration de microservices ASP.NET Core de Kubernetes vers OpenShift.",
      "Supervision avec Grafana et suivi des indicateurs d'engagement des campagnes.",
    ],
    results:
      "Des services intégrés à MaxIt et suivis en production, dont une offre dédiée aux jeunes et la consultation des résultats des examens nationaux.",
    learnings:
      "Travailler dans un environnement de production exigeant : sécurité et conformité, coordination avec l'exploitation, et développement guidé par les spécifications (Spec Kit).",
  },
  subprojects: [
    {
      name: "Univers Jeunes",
      summary:
        "Offre jeunes 15-35 ans : inscription, souscription de forfaits pour soi ou en cadeau, solde de points fidélité.",
    },
    {
      name: "Résultats officiels",
      summary:
        "Consultation des résultats du Baccalauréat, du Probatoire et du GCE par matricule, en français et en anglais.",
    },
    {
      name: "WebViews commerciales",
      summary:
        "Orange Bonus, BIM, Sembewoila, Homebox, Univers Premium : souscription d'offres, de bonus et de forfaits.",
    },
  ],
  confidential: true,
  featured: { order: 3 },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : un téléphone qui affiche une grille de mini apps, l'une s'ouvre en plein écran",
    approved: true,
  },
} satisfies ProjectInput;
