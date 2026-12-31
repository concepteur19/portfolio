import type { ProjectInput } from "../schema";
import capture from "./capture.png";
import sketch from "./sketch.svg";

// No public repository. The capture runs the app locally with fictitious guests and numbers.
export default {
  id: "whatsapp-qr",
  title: "QR Code WhatsApp",
  summary:
    "Invitations de mariage à QR code : en le scannant, l'invité ouvre WhatsApp avec sa confirmation déjà écrite. Import Excel, export PNG, SVG ou PDF.",
  context: "personal",
  period: { start: "2026-07" },
  role: "Conception et développement, pour le mariage d'un proche",
  technologies: ["Next.js", "Tailwind CSS", "Docker", "nginx", "Kubernetes"],
  images: [
    {
      image: capture,
      alt: "Formulaire d'invitation rempli pour un couple fictif, avec le QR code généré et le bouton de téléchargement du PDF",
      caption: "Données de démonstration",
      format: "other",
    },
  ],
  caseStudy: {
    context:
      "Pour un mariage, chaque invité reçoit une invitation avec un QR code. En le scannant, il ouvre WhatsApp avec un message de confirmation déjà rédigé pour les mariés.",
    solution: [
      "Une invitation pour une personne ou pour un couple, avec « Mr. et Mme. » ajouté automatiquement.",
      "Toute la liste d'invités importée depuis un fichier Excel.",
      "Un export en PNG, SVG ou PDF, prêt à imprimer ou à envoyer.",
    ],
  },
  // Sketch validated by Zobel on 2026-12-28 (spec 004, FR-025).
  illustration: {
    image: sketch,
    alt: "Croquis : une liste d'invités, un QR code, puis un message WhatsApp",
    approved: true,
  },
} satisfies ProjectInput;
