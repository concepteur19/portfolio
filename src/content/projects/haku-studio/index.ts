import type { ProjectInput } from "../schema";
import capture from "./capture.png";

// Written from the public repository: 13 commits, 10 by Zobel, the others by the studio's
// founder (styling and deployment).
export default {
  id: "haku-studio",
  title: "Haku Studio",
  summary:
    "Site vitrine de Haku Studio, un studio de design et de développement web : ses services, ses réalisations et son équipe, avec des animations.",
  context: "employer",
  organization: "Haku Studio",
  period: { start: "2025-07", end: "2025-09" },
  role: "Co-fondateur, développement du site avec le fondateur du studio",
  technologies: ["React", "Vite", "Tailwind CSS", "Motion"],
  links: [
    { type: "demo", url: "https://haku-landing-page-blue.vercel.app" },
    { type: "code-frontend", url: "https://github.com/concepteur19/haku_landing_page" },
  ],
  images: [
    {
      image: capture,
      alt: "Accueil du site de Haku Studio : la présentation du studio en blanc sur fond noir",
      format: "desktop",
    },
  ],
} satisfies ProjectInput;
