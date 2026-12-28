import type { ProjectInput } from "../schema";
import sketch from "./sketch.svg";

// No public repository. Captures only with fictitious guest names.
export default {
  id: "whatsapp-qr",
  title: "QR Code WhatsApp",
  summary:
    "Génération de QR codes WhatsApp avec message personnalisé par invité, import Excel et export PNG, SVG ou PDF.",
  context: "personal",
  period: { start: "2026-07" },
  role: "Conception et développement",
  technologies: ["Next.js", "Tailwind CSS", "Docker", "nginx", "Kubernetes"],
  // Proposed sketch (spec 004): shown once Zobel validates it with approved: true.
  illustration: {
    image: sketch,
    alt: "Croquis : une liste d'invités, un QR code, puis un message WhatsApp",
  },
} satisfies ProjectInput;
