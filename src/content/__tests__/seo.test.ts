import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getEducation, getEverydaySkills, getProfile } from "@/content/index";
import { getProjects } from "@/content/projects/load";
import {
  buildRobots,
  buildSeo,
  buildSitemap,
  getNotFoundMeta,
  getPageMeta,
  getPublishedPages,
  getShareImages,
  type JsonLd,
  type SeoSources,
} from "@/content/seo";
import { site, siteUrl } from "@/content/site";

const sources: SeoSources = {
  site,
  siteUrl,
  profile: getProfile(),
  projects: getProjects(),
  education: getEducation(),
  everydaySkills: getEverydaySkills(),
  portraitSrc: "/portrait.jpg",
};
const seo = buildSeo(sources);
const pages = getPublishedPages(seo);
const projectIds = getProjects().map((project) => project.id);
const pagesDir = path.resolve(__dirname, "../../pages");

describe("published pages", () => {
  it("lists the home, projects and about pages and one page per visible fiche", () => {
    expect(pages.map((page) => page.path)).toEqual([
      "/",
      "/projects",
      "/about",
      ...projectIds.map((id) => `/projects/${id}`),
    ]);
  });

  it("matches the routes of src/pages, so no page is forgotten", () => {
    const routes: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name !== "api") walk(full);
          continue;
        }
        if (!entry.name.endsWith(".tsx")) continue;
        const route = "/" + path.relative(pagesDir, full).replace(/\.tsx$/, "").replace(/(^|\/)index$/, "");
        if (["/_app", "/_document", "/404"].includes(route)) continue;
        if (route.includes("[id]")) routes.push(...projectIds.map((id) => route.replace("[id]", id)));
        else routes.push(route === "/" ? "/" : route.replace(/\/$/, ""));
      }
    };
    walk(pagesDir);
    expect(new Set(routes)).toEqual(new Set(pages.map((page) => page.path)));
  });
});

describe("page metadata", () => {
  it.each(pages.map((page) => page.path))("%s has complete metadata", (pagePath) => {
    const meta = getPageMeta(pagePath, seo);
    expect(typeof meta.title).toBe("string");
    expect(meta.description.length).toBeGreaterThanOrEqual(50);
    expect(meta.description.length).toBeLessThanOrEqual(160);
    expect(meta.canonical).toBe(new URL(pagePath, siteUrl).href);
    expect(meta.canonical).not.toMatch(/[?#]/);
    expect(meta.image.url).toMatch(new RegExp(`^${siteUrl}/og/[a-z0-9-]+\\.png$`));
    expect(meta.image.alt).toMatch(/^Aperçu : /);
    expect(meta.noindex).toBe(false);
    expect(meta.description).not.toContain("—");
  });

  it("gives every published page its own description", () => {
    const descriptions = pages.map((page) => page.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("builds the titles and types of the data model", () => {
    const profile = getProfile();
    expect(getPageMeta("/", seo)).toMatchObject({
      title: `Zobel Nguening · ${profile.title}`,
      type: "website",
    });
    expect(getPageMeta("/projects", seo)).toMatchObject({ title: "Projets · Zobel Nguening", type: "website" });
    expect(getPageMeta("/about", seo)).toMatchObject({ title: "À propos · Zobel Nguening", type: "profile" });
    expect(getPageMeta("/projects/kibreeze", seo)).toMatchObject({
      title: "Kibreeze · Zobel Nguening",
      type: "article",
      image: { url: `${siteUrl}/og/projects-kibreeze.png`, alt: "Aperçu : Kibreeze" },
    });
    expect(getPageMeta("/", seo).image.url).toBe(`${siteUrl}/og/home.png`);
  });

  it("marks only the 404 as not indexed, without canonical address", () => {
    const meta = getNotFoundMeta(seo);
    expect(meta.noindex).toBe(true);
    expect(meta.canonical).toBeNull();
    expect(meta.jsonLd).toBeNull();
    expect(meta.image.url).toBe(`${siteUrl}/og/home.png`);
  });

  it("refuses an unpublished path", () => {
    expect(() => getPageMeta("/projects/inconnu", seo)).toThrow(/Page non publiée/);
  });

  it("names both pages when two descriptions are the same", () => {
    const copy = structuredClone(site) as typeof site & { pages: { about: { description: string } } };
    copy.pages.about.description = site.pages.projects.description;
    expect(() => buildSeo({ ...sources, site: copy })).toThrow(/\/projects et \/about/);
  });

  it("names the file and the field when a description is missing or too short", () => {
    const copy = structuredClone(site) as typeof site & { pages: { projects: { description: string } } };
    copy.pages.projects.description = "";
    expect(() => buildSeo({ ...sources, site: copy })).toThrow(
      /Contenu invalide dans src\/content\/site\.ts › pages\.projects\.description : 50 caractères au minimum/,
    );
    const projects = structuredClone(sources.projects);
    projects[0].summary = "Trop court.";
    expect(() => buildSeo({ ...sources, projects })).toThrow(
      new RegExp(`src/content/projects/${projects[0].id}/index\\.ts › summary : 50 caractères au minimum`),
    );
  });

  it("refuses a malformed Search Console verification token", () => {
    const copy = { ...site, searchConsole: { googleVerification: "<meta name=x>" } };
    expect(() => buildSeo({ ...sources, site: copy })).toThrow(
      /site\.ts › searchConsole\.googleVerification : jeton de vérification Google attendu/,
    );
  });

  it("refuses a site address with a trailing slash", () => {
    expect(() => buildSeo({ ...sources, siteUrl: `${siteUrl}/` })).toThrow(/site\.ts › siteUrl/);
  });
});

describe("share images", () => {
  const images = getShareImages(seo);

  it("has one image per published page, with the keys of the metadata", () => {
    expect(images.map((image) => image.key)).toEqual(
      pages.map((page) => getPageMeta(page.path, seo).image.url.match(/og\/(.+)\.png$/)![1]),
    );
  });

  it("signs every image with the name and the job title", () => {
    for (const image of images) expect(image.byline).toBe(`Zobel Nguening · ${getProfile().title}`);
  });

  it("chooses the visual of spec 004, never a logo", () => {
    const byKey = Object.fromEntries(images.map((image) => [image.key, image]));
    expect(byKey.home.visual).toBe("hero");
    expect(byKey.projects.visual).toBe("none");
    expect(byKey.about.visual).toBe("none");
    for (const project of getProjects()) {
      const image = byKey[`projects-${project.id}`];
      const expected =
        project.cover.kind === "image" ? "capture" : project.cover.kind === "illustration" ? "sketch" : "none";
      expect(image.visual, project.id).toBe(expected);
      if (expected === "none") expect(image.visualFile).toBeNull();
      else expect(image.visualFile).not.toMatch(/logo/);
    }
  });

  it("shows only the approved sketch of the confidential project", () => {
    const maxit = images.find((image) => image.key === "projects-maxit")!;
    expect(maxit.visual).toBe("sketch");
    expect(maxit.visualFile).toMatch(/maxit\/sketch\.svg$/);
  });
});

describe("indexing files", () => {
  it("lists exactly the published pages in the sitemap", () => {
    const sitemap = buildSitemap(seo);
    expect(sitemap).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    const locs = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map((match) => match[1]);
    expect(locs).toEqual(pages.map((page) => new URL(page.path, siteUrl).href));
    expect(sitemap).not.toMatch(/lastmod|404|\/api\//);
    for (const loc of locs) expect(loc).not.toMatch(/[?#]/);
  });

  it("allows crawling in production and points to the sitemap", () => {
    expect(buildRobots("production", seo)).toBe(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    );
  });

  it.each([undefined, "preview", "development"])("forbids crawling when VERCEL_ENV is %s", (env) => {
    expect(buildRobots(env, seo)).toBe("User-agent: *\nDisallow: /\n");
  });
});

describe("structured data", () => {
  const graph = (jsonLd: JsonLd | null) => (jsonLd?.["@graph"] as JsonLd[]) ?? [];
  const home = getPageMeta("/", seo).jsonLd;
  const person = graph(home).find((node) => node["@type"] === "Person")!;

  it("describes the site and the person on the home page", () => {
    expect(graph(home).map((node) => node["@type"])).toEqual(["WebSite", "Person"]);
    expect(person).toMatchObject({
      "@id": `${siteUrl}/#person`,
      name: "Zobel Ulrich Nguening Tchomgui",
      alternateName: "Zobel Nguening",
      jobTitle: getProfile().title,
      address: { "@type": "PostalAddress", addressLocality: "Douala", addressCountry: "CM" },
      image: `${siteUrl}/portrait.jpg`,
      url: `${siteUrl}/`,
    });
    expect(Object.keys(person.address as JsonLd).sort()).toEqual(["@type", "addressCountry", "addressLocality"]);
    expect(person.sameAs).toEqual([
      "https://github.com/concepteur19",
      "https://linkedin.com/in/zobel-ulrich-nguening-tchomgui-825a01224/",
      "https://twitter.com/nguening",
    ]);
    expect((person.knowsAbout as string[]).length).toBeGreaterThan(0);
    expect((person.alumniOf as JsonLd[]).length).toBeGreaterThan(0);
  });

  it("makes the person the main entity of the about page", () => {
    expect(getPageMeta("/about", seo).jsonLd).toMatchObject({ "@type": "ProfilePage", mainEntity: person });
  });

  it("describes each project with Zobel as author", () => {
    for (const project of getProjects()) {
      const jsonLd = getPageMeta(`/projects/${project.id}`, seo).jsonLd!;
      expect(jsonLd).toMatchObject({
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        author: { "@id": `${siteUrl}/#person` },
        image: `${siteUrl}/og/projects-${project.id}.png`,
        url: `${siteUrl}/projects/${project.id}`,
      });
      expect(jsonLd.temporalCoverage).toMatch(/^\d{4}-\d{2}\/(\d{4}-\d{2}|\.\.)$/);
      expect(jsonLd.keywords).toEqual(project.technologies.map((technology) => technology.name));
    }
  });

  it("has no structured data on the projects list", () => {
    expect(getPageMeta("/projects", seo).jsonLd).toBeNull();
  });

  it("never carries a phone number, an e-mail or a precise address (principle VII)", () => {
    const forbidden = ["telephone", "email", "streetAddress", "postalCode", "birthDate", "taxID", "identifier"];
    const walk = (value: unknown, where: string): void => {
      if (typeof value === "string") {
        expect(value, where).not.toMatch(/mailto:|@gmail|\+?\d[\d .-]{7,}\d/);
        return;
      }
      if (Array.isArray(value)) return value.forEach((item, index) => walk(item, `${where}[${index}]`));
      if (value && typeof value === "object") {
        for (const [key, child] of Object.entries(value)) {
          expect(forbidden, `${where}.${key}`).not.toContain(key);
          walk(child, `${where}.${key}`);
        }
      }
    };
    for (const page of pages) walk(getPageMeta(page.path, seo).jsonLd, page.path);
  });

  it("gives the confidential project no external link", () => {
    const jsonLd = getPageMeta("/projects/maxit", seo).jsonLd!;
    const urls = JSON.stringify(jsonLd).match(/https?:\/\/[^"]+/g) ?? [];
    for (const url of urls) {
      if (url === "https://schema.org") continue;
      expect(url.startsWith(siteUrl), url).toBe(true);
    }
  });
});
