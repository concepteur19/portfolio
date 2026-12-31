import type { ProjectInput } from "../schema";
import home from "./capture-accueil.png";
import tracking from "./capture-suivi.png";

// Private repository, so no link. Written from its README and specification (2026-12).
// Captures come from the clickable prototype, run locally; all its data is fictitious.
export default {
  id: "fretlink",
  title: "FretLink",
  summary:
    "Suivi de colis pour les transitaires de fret aérien entre la Chine et le Cameroun, de l'entrepôt de Guangzhou jusqu'au guichet de retrait.",
  context: "personal",
  period: { start: "2026-12" },
  role: "Projet mené seul : cadrage, spécification, prototype et développement",
  technologies: ["Laravel", "Livewire", "Filament", "PostgreSQL", "Tailwind CSS", "Pest", "Docker"],
  images: [
    {
      image: home,
      alt: "Accueil du prototype sur mobile : bouton pour créer son code client et simulateur de prix selon le poids",
      caption: "Prototype, données fictives",
      format: "mobile",
    },
    {
      image: tracking,
      alt: "Suivi d'un colis sur mobile : arrivée prévue, montant à payer et étapes depuis Guangzhou",
      caption: "Prototype, données fictives",
      format: "mobile",
    },
  ],
  caseStudy: {
    context:
      "Des commerçants camerounais achètent sur Alibaba et passent par un transitaire qui regroupe leurs colis à Guangzhou, puis les envoie par avion à Douala ou à Yaoundé. Le suivi se fait surtout par messages.",
    problem:
      "Le client veut savoir où en est son carton et combien il paiera. Le transitaire doit réceptionner, regrouper et remettre chaque colis à la bonne personne.",
    role: "Je mène le projet seul : cadrage du besoin, spécification, prototype cliquable, puis développement de l'application.",
    solution: [
      "Le client crée son code, le donne à son fournisseur et déclare ses colis.",
      "Un simulateur donne le prix avant l'envoi, selon le poids et le contenu.",
      "Le client suit chaque carton, de l'entrepôt de Guangzhou jusqu'au guichet de Douala ou de Yaoundé.",
      "Les agents réceptionnent les colis en chinois ou en français, les regroupent en lots et les remettent contre un code de retrait.",
    ],
    results:
      "Cadrage et spécification terminés, prototype cliquable prêt, développement de l'application en cours.",
  },
} satisfies ProjectInput;
