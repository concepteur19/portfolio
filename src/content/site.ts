import type { NavItemInput } from "./schema";

// Absolute URLs (share previews). Spec 003 may move the site to a custom domain.
export const siteUrl = "https://portfolio-phi-one-99.vercel.app";

// "Contact" is added by the navigation as a mailto: link until spec 005 brings a page.
// "Articles" comes back with spec 007 (blog), together with its page.
export const navItems = [
  { href: "/projects", label: "Projets" },
  { href: "/about", label: "À propos" },
] satisfies NavItemInput[];
