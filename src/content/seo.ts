// Server-side only (spec 003): call these functions from getStaticProps or from the build
// script, never from components, so that Zod stays out of the client bundle. Components
// import the types only.
import portrait from "../assets/images/pro.jpg";
import { getEducation, getEverydaySkills, getProfile, type Education, type Profile } from "./index";
import { getProjects, type ProjectView } from "./projects/load";
import { formatContentError, pageDescription, siteSchema, type Site } from "./schema";
import { site as rawSite, siteUrl as rawSiteUrl } from "./site";

export type PageType = "website" | "profile" | "article";

export type PublishedPage = {
  /** Share image key: home, projects, about, projects-<id>. */
  key: string;
  path: string;
  /** Page name alone: the project name, « Projets », or the display name for the home page. */
  shortTitle: string;
  title: string;
  description: string;
  type: PageType;
};

export type JsonLd = Record<string, unknown>;

export type PageMetaView = {
  path: string;
  title: string;
  description: string;
  /** null on the 404, which is not indexed. */
  canonical: string | null;
  type: PageType;
  siteName: string;
  image: { url: string; alt: string };
  twitterCreator: string | null;
  noindex: boolean;
  jsonLd: JsonLd | null;
};

export type ShareImageSpec = {
  key: string;
  title: string;
  subtitle: string;
  byline: string;
  visual: "hero" | "capture" | "sketch" | "none";
  /** Path of the capture or sketch file as the content import gives it. */
  visualFile: string | null;
};

export type SeoSources = {
  site: unknown;
  siteUrl: string;
  profile: Profile;
  projects: ProjectView[];
  education: Education[];
  everydaySkills: string[];
  portraitSrc: string;
};

export type Seo = {
  site: Site;
  siteUrl: string;
  pages: PublishedPage[];
  person: JsonLd;
  profile: Profile;
  projects: ProjectView[];
};

const COUNTRY_CODES: Record<string, string> = { Cameroun: "CM" };

function contentError(file: string, path: string, message: string): Error {
  return new Error(`Contenu invalide dans src/content/${file} › ${path} : ${message}`);
}

function checkDescription(file: string, path: string, value: string): string {
  const result = pageDescription.safeParse(value);
  if (!result.success) throw contentError(file, path, result.error.issues[0].message);
  return result.data;
}

function buildPerson(sources: SeoSources, siteUrl: string): JsonLd {
  const { profile } = sources;
  const [locality, country] = profile.location.split(",").map((part) => part.trim());
  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.fullName,
    alternateName: profile.displayName,
    jobTitle: profile.title,
    address: {
      "@type": "PostalAddress",
      addressLocality: locality,
      addressCountry: COUNTRY_CODES[country] ?? country,
    },
    image: new URL(sources.portraitSrc, siteUrl).href,
    url: `${siteUrl}/`,
    // Public profiles only: the e-mail stays out of structured data (spec 003, assumptions).
    sameAs: profile.socials.filter((social) => social.network !== "email").map((social) => social.url),
    knowsAbout: sources.everydaySkills,
    alumniOf: sources.education.map((entry) => ({ "@type": "EducationalOrganization", name: entry.school })),
  };
}

/** Builds and validates everything search and sharing need, from the given content. */
export function buildSeo(sources: SeoSources): Seo {
  if (!/^https:\/\/[^/]+$/.test(sources.siteUrl)) {
    throw contentError("site.ts", "siteUrl", "adresse https sans barre finale attendue");
  }
  const parsed = siteSchema.safeParse(sources.site);
  if (!parsed.success) throw formatContentError("site.ts", parsed.error);
  const site = parsed.data;
  const { profile, projects, siteUrl } = sources;
  const name = site.siteName;

  const pages: PublishedPage[] = [
    {
      key: "home",
      path: "/",
      shortTitle: profile.displayName,
      title: `${profile.displayName} · ${profile.title}`,
      description: checkDescription("profile.ts", "pitch", profile.pitch),
      type: "website",
    },
    {
      key: "projects",
      path: "/projects",
      shortTitle: site.pages.projects.title,
      title: `${site.pages.projects.title} · ${name}`,
      description: site.pages.projects.description,
      type: "website",
    },
    {
      key: "about",
      path: "/about",
      shortTitle: site.pages.about.title,
      title: `${site.pages.about.title} · ${name}`,
      description: site.pages.about.description,
      type: "profile",
    },
    ...projects.map((project) => ({
      key: `projects-${project.id}`,
      path: `/projects/${project.id}`,
      shortTitle: project.title,
      title: `${project.title} · ${name}`,
      description: checkDescription(`projects/${project.id}/index.ts`, "summary", project.summary),
      type: "article" as const,
    })),
  ];

  const seen = new Map<string, string>();
  for (const page of pages) {
    const other = seen.get(page.description);
    if (other) {
      throw new Error(
        `Contenu invalide › description : les pages ${other} et ${page.path} ont la même description (FR-001)`,
      );
    }
    seen.set(page.description, page.path);
  }

  return { site, siteUrl, pages, person: buildPerson(sources, siteUrl), profile, projects };
}

let cache: Seo | undefined;
function seo(): Seo {
  cache ??= buildSeo({
    site: rawSite,
    siteUrl: rawSiteUrl,
    profile: getProfile(),
    projects: getProjects(),
    education: getEducation(),
    everydaySkills: getEverydaySkills(),
    portraitSrc: portrait.src,
  });
  return cache;
}

export function getPublishedPages(source: Seo = seo()): PublishedPage[] {
  return source.pages;
}

const imageUrl = (source: Seo, key: string) => `${source.siteUrl}/og/${key}.png`;

function jsonLdFor(source: Seo, page: PublishedPage): JsonLd | null {
  const { site, siteUrl, person } = source;
  const context = "https://schema.org";
  if (page.key === "home") {
    return {
      "@context": context,
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          name: site.siteName,
          url: `${siteUrl}/`,
          inLanguage: "fr",
          author: { "@id": person["@id"] },
        },
        person,
      ],
    };
  }
  if (page.key === "about") {
    return {
      "@context": context,
      "@type": "ProfilePage",
      url: `${siteUrl}/about`,
      name: page.title,
      inLanguage: "fr",
      mainEntity: person,
    };
  }
  const project = source.projects.find((candidate) => `/projects/${candidate.id}` === page.path);
  if (!project) return null;
  // A confidential project publishes no link (spec 002, research R2): nothing more here.
  return {
    "@context": context,
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    temporalCoverage: `${project.period.start}/${project.period.end ?? ".."}`,
    keywords: project.technologies.map((technology) => technology.name),
    author: { "@type": "Person", "@id": person["@id"], name: person.name, url: person.url },
    image: imageUrl(source, page.key),
    url: new URL(page.path, siteUrl).href,
    inLanguage: "fr",
  };
}

function twitterCreator(source: Seo): string | null {
  return source.profile.socials.find((social) => social.network === "x")?.handle ?? null;
}

export function getPageMeta(path: string, source: Seo = seo()): PageMetaView {
  const page = source.pages.find((candidate) => candidate.path === path);
  if (!page) throw new Error(`Page non publiée : ${path} (ajoutez-la à src/content/seo.ts)`);
  return {
    path: page.path,
    title: page.title,
    description: page.description,
    canonical: new URL(page.path, source.siteUrl).href,
    type: page.type,
    siteName: source.site.siteName,
    image: { url: imageUrl(source, page.key), alt: `Aperçu : ${page.shortTitle}` },
    twitterCreator: twitterCreator(source),
    noindex: false,
    jsonLd: jsonLdFor(source, page),
  };
}

export function getNotFoundMeta(source: Seo = seo()): PageMetaView {
  const { title, description } = source.site.pages.notFound;
  return {
    path: "/404",
    title: `${title} · ${source.site.siteName}`,
    description,
    canonical: null,
    type: "website",
    siteName: source.site.siteName,
    image: { url: imageUrl(source, "home"), alt: `Aperçu : ${source.profile.displayName}` },
    twitterCreator: twitterCreator(source),
    noindex: true,
    jsonLd: null,
  };
}

export function getNotFoundHeading(source: Seo = seo()): string {
  return source.site.pages.notFound.title;
}

export function getShareImages(source: Seo = seo()): ShareImageSpec[] {
  const { profile } = source;
  const byline = `${profile.displayName} · ${profile.title}`;
  return source.pages.map((page) => {
    const base = { key: page.key, title: page.shortTitle, subtitle: page.description, byline };
    if (page.key === "home") return { ...base, visual: "hero", visualFile: null };
    const project = source.projects.find((candidate) => `/projects/${candidate.id}` === page.path);
    // The cover already follows spec 004: capture, then approved illustration only.
    if (project?.cover.kind === "image") {
      return { ...base, visual: "capture", visualFile: project.cover.image.src };
    }
    if (project?.cover.kind === "illustration") {
      return { ...base, visual: "sketch", visualFile: project.cover.image.src };
    }
    return { ...base, visual: "none", visualFile: null };
  });
}

export function buildSitemap(source: Seo = seo()): string {
  const urls = source.pages
    .map((page) => `  <url><loc>${new URL(page.path, source.siteUrl).href}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Production allows everything but /api/; any other environment forbids everything. */
export function buildRobots(vercelEnv: string | undefined, source: Seo = seo()): string {
  if (vercelEnv !== "production") return "User-agent: *\nDisallow: /\n";
  return `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${source.siteUrl}/sitemap.xml\n`;
}
