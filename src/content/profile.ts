import type { ProfileInput } from "./schema";

export const profile = {
  displayName: "Zobel Nguening",
  fullName: "Zobel Ulrich Nguening Tchomgui",
  title: "Ingénieur Logiciel Fullstack",
  specialties: ["React", "ASP.NET Core", "Laravel"],
  tagline:
    "Ingénieur en informatique diplômé de l'ENSP Douala, avec {experience} d'expérience. Chez Orange Cameroun, je développe les offres de la super app MaxIt, de l'écran que voit le client jusqu'au serveur qui active l'offre.",
  pitch:
    "Je construis des applications web et mobiles, de l'écran jusqu'au serveur, et je les suis une fois en ligne.",
  bio: [
    "Je suis ingénieur des systèmes d'information chez Sprint Pay, en mission à la Digital Factory d'Orange Cameroun. Je fais les écrans de souscription que voit le client, et les services qui traitent son paiement, lui envoient le SMS de confirmation et activent l'offre. Ces derniers mois, j'ai travaillé sur WelcomePack et Orange Bonus, et avant cela sur les mini apps Univers Jeunes et Résultats officiels.",
    "Je suis aussi co-fondateur de PhiBrain Inc SARL, où j'ai conçu Clickschool, une plateforme de gestion scolaire. En freelance, j'ai livré Kibreeze, le site d'une agence de séjours à Kribi, et Connecteur360, une plateforme d'investissement entre le Canada et le Cameroun. Pour des mariages de proches, j'ai fait un faire-part en forme de passeport et des invitations à QR code qui ouvrent WhatsApp.",
    "De 2024 à 2025, j'ai enseigné l'informatique au collège et au lycée, ce qui m'a appris à expliquer sans jargon. En dehors du code, je dessine et je regarde de près le travail des artistes qui soignent chaque détail.",
  ],
  currentRoleId: "ingsi-orange",
  location: "Douala, Cameroun",
  email: "zobel.tchomgui@gmail.com",
  socials: [
    {
      network: "github",
      url: "https://github.com/concepteur19",
      handle: "@concepteur19",
      label: "GitHub de Zobel Nguening",
    },
    {
      network: "linkedin",
      url: "https://linkedin.com/in/zobel-ulrich-nguening-tchomgui-825a01224/",
      handle: "zobel-ulrich-nguening-tchomgui",
      label: "LinkedIn de Zobel Nguening",
    },
    {
      network: "x",
      url: "https://twitter.com/nguening",
      handle: "@nguening",
      label: "X (Twitter) de Zobel Nguening",
    },
    {
      network: "email",
      url: "mailto:zobel.tchomgui@gmail.com",
      handle: "zobel.tchomgui@gmail.com",
      label: "Écrire à Zobel Nguening",
    },
  ],
  cv: {
    path: "/cv/zobel-nguening-cv.pdf",
    downloadName: "Zobel-Nguening-CV.pdf",
  },
} satisfies ProfileInput;
