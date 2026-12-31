import type { NavItemInput, SiteInput } from "./schema";

// Absolute URLs (canonical addresses, sitemap, share images, structured data) all derive
// from this single value (spec 003, FR-003). A custom domain changes only this line.
export const siteUrl = "https://portfolio-phi-one-99.vercel.app";

// "Contact" is added by the navigation as a mailto: link until spec 005 brings a page.
// "Articles" comes back with spec 007 (blog), together with its page.
export const navItems = [
  { href: "/projects", label: "Projets" },
  { href: "/about", label: "À propos" },
] satisfies NavItemInput[];

// Search and sharing (spec 003): page titles and descriptions that do not come from the
// profile or a project fiche. Descriptions: 50 to 160 characters, one per page.
export const site: SiteInput = {
  siteName: "Zobel Nguening",
  pages: {
    projects: {
      title: "Projets",
      description:
        "Plateformes web, offres Orange, projets personnels et challenges front-end de Zobel Nguening, avec le contexte et le rôle tenu sur chaque projet.",
    },
    about: {
      title: "À propos",
      description:
        "Parcours, compétences et formation de Zobel Nguening, ingénieur logiciel fullstack à Douala : React, ASP.NET Core, Laravel.",
    },
    notFound: {
      title: "Page introuvable",
      description:
        "Cette adresse ne correspond à aucune page du portfolio de Zobel Nguening.",
    },
  },
  // Umami Cloud website id (spec 003, research R1). Not a secret: it appears in the HTML
  // of every page. Absent, no measurement script is loaded.
  analytics: { websiteId: "212df3dd-7649-40e2-95c9-85d68150ef73" },
  searchConsole: { googleVerification: "zca3Q3LA9GDd4IPEXoq2rXEQgnolphGiY-DdYfqfmoM" },
  privacyNote: "Mesure d'audience anonyme, sans cookie.",
};
