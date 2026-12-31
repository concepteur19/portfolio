import type { ProjectInput } from "../schema";
import capture from "./capture.png";
import logo from "./logo.png";

export default {
  id: "click-school",
  title: "Click School",
  summary:
    "Plateforme de gestion scolaire : notes et bulletins, un accès pour chaque membre de l'école, et les parents suivent leurs enfants à distance.",
  context: "employer",
  organization: "PhiBrain Inc SARL",
  period: { start: "2024-01", end: "2025-06" },
  role: "Analyse du besoin, conception et développement",
  technologies: ["Next.js", "Tailwind CSS", "Laravel"],
  links: [{ type: "demo", url: "https://lcdrv2.n0c.world" }],
  images: [{ image: capture, alt: "Page de connexion de Click School", format: "desktop" }],
  logo,
} satisfies ProjectInput;
