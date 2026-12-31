import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

// Confidential (constitution, principle VII): product-level description only, no link,
// no figure, no internal architecture or tooling. Captures need approved: true and
// Zobel's validation. The id stays "maxit" so existing URLs keep working (FR-024).
export default {
  id: "maxit",
  title: "Offres Orange dans la super app MaxIt",
  summary:
    "Les offres d'Orange Cameroun dans MaxIt, de l'écran au serveur : souscription, paiement Orange Money, SMS de confirmation et suivi en production.",
  context: "orange-cameroun",
  organization: "Orange Cameroun (mission INGSi, Sprint Pay)",
  period: { start: "2025-09" },
  role: "Développeur fullstack : écrans, services côté serveur, mises en production et suivi",
  technologies: ["ASP.NET Core", "React", "TypeScript", "Taro", "OpenShift", "Grafana"],
  caseStudy: {
    context:
      "Orange Cameroun vend une partie de ses offres dans MaxIt, son application utilisée par des millions de clients. Chaque offre a son parcours : le client choisit, paie, reçoit une confirmation et l'offre s'active.",
    problem:
      "Une offre passe par l'écran, le paiement, les SMS et les systèmes d'Orange. Si une étape échoue sans explication, le client abandonne ou paie sans rien recevoir.",
    role: "En mission pour INGSi (Sprint Pay) à la Digital Factory, je travaille des deux côtés : les écrans que voit le client et les services qui traitent sa demande. Je prépare aussi les mises en production avec l'équipe d'exploitation.",
    solution: [
      "Des parcours de souscription complets : choix de l'offre, paiement par Orange Money, crédit ou points, puis confirmation par SMS.",
      "Des messages clairs quand quelque chose bloque, par exemple un solde Orange Money insuffisant ou un paiement encore en attente.",
      "Un suivi en production avec des journaux et des tableaux de bord, et les corrections demandées pendant la recette.",
      "La migration de services vers une nouvelle plateforme d'hébergement, avec l'équipe d'exploitation.",
    ],
    results:
      "Des offres en service dans MaxIt, que je suis au quotidien avec l'équipe d'exploitation.",
    learnings:
      "Quand un paiement échoue, le client doit comprendre quoi faire. J'ai appris à soigner ces cas autant que le parcours normal, et à préparer chaque mise en production avec l'exploitation plutôt qu'à la dernière minute.",
  },
  subprojects: [
    {
      name: "WelcomePack",
      summary:
        "L'offre de bienvenue : un forfait offert, une proposition pour aller plus loin et un SMS avec le lien de l'application adapté au téléphone.",
    },
    {
      name: "Orange Bonus",
      summary:
        "Souscription aux bonus : le service côté serveur, l'écran, les messages d'erreur et le suivi en production.",
    },
    {
      name: "Univers Jeunes",
      summary:
        "L'espace des 15-35 ans : inscription, forfaits pour soi ou en cadeau, solde de points fidélité.",
    },
    {
      name: "Résultats officiels",
      summary:
        "Consultation des résultats du Baccalauréat, du Probatoire et du GCE par matricule, en français et en anglais.",
    },
  ],
  confidential: true,
  featured: { order: 3 },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : un téléphone qui affiche une grille de services, l'un s'ouvre en plein écran",
    approved: true,
  },
} satisfies ProjectInput;
