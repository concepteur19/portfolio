---
description: "Task list for 003-seo-analytics"
---

# Tasks: Référencement, partage et mesure d'audience

**Input**: Design documents from `specs/003-seo-analytics/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Tests**: inclus. Le plan (Technical Context) et research R9 exigent des tests Vitest des métadonnées, de la correspondance entre routes et pages publiées, du JSON-LD, du sitemap et du `robots.txt`, et de `track`.

**Organization**: une phase par user story, dans l'ordre du plan (« Ordre de livraison ») : base commune, US1 (partage), US2 (recherche), US3 (mesure), puis vérifications.

## Format: `[ID] [P?] [Story] Description`

- **[P]** : peut tourner en parallèle (fichier différent, aucune dépendance sur une tâche non terminée)
- **[Story]** : user story concernée (US1 à US3)

## Règles communes à toutes les tâches

- Le dépôt GitHub est **public** (principe VII) : images de partage, JSON-LD et événements ne contiennent rien de plus que ce que la page publie. Aucune adresse interne, aucun élément interne à Orange ; MaxIt n'utilise que son croquis validé. Jamais de téléphone, d'e-mail ni d'adresse précise dans le JSON-LD.
- Les fichiers générés (`public/og/`, `public/sitemap.xml`, `public/robots.txt`) ne sont jamais commités. Une image de partage n'est publiée qu'après la validation de la planche par Zobel (D2).
- Les composants n'importent jamais `zod`, `src/content/index.ts`, `src/content/projects/load.ts` ni `src/content/seo.ts` en valeur : seulement des types (`import type`). Seuls `getStaticProps`, `getStaticPaths` et le script de construction appellent ces modules.
- Erreurs de contenu au format habituel : `Contenu invalide dans src/content/<fichier> › <chemin> : <message>`.
- Aucun tiret long (—) dans les textes affichés ni dans les métadonnées. Code, identifiants et commits en anglais ; textes du site en français.
- Les trois textes marqués « premier jet » restent à valider par Zobel avant la fusion (D2).
- Aucun test sous `src/pages/` : Next le construirait comme une page.
- Scan des termes confidentiels (`grep -iwFf` avec la liste locale) avant chaque push, fichiers générés compris.

---

## Phase 1: Setup

**Purpose**: outillage du script de construction et polices des images, sans changer le site.

- [X] T001 Add `tsx` as the only new devDependency in `package.json` (`npm install -D tsx`) and add the script `"prebuild": "tsx --import ./scripts/static-image-hooks.mjs scripts/build-meta.tsx"`. Do not add `next-sitemap`, `satori` or `@resvg/resvg-js` (research R4, R6).
  - Note : la configuration npm de la machine passe par un proxy de bureau injoignable hors du bureau ; installation faite avec `--proxy=null --https-proxy=null` pour cette seule commande, sans changer la configuration.
- [X] T002 [P] Append to `.gitignore`, under a `# generated at build time (spec 003)` comment: `/public/og/`, `/public/sitemap.xml`, `/public/robots.txt`.
- [X] T003 [P] Add the static TTF fonts for the share images in `scripts/og/fonts/` (research R4, « Polices »): `AtkinsonHyperlegibleNext-Regular.ttf` (wght 400) and `AtkinsonHyperlegibleNext-ExtraBold.ttf` (wght 800), instantiated with fontTools (`fontTools.varLib.instancer`, scratchpad venv) from the variable `AtkinsonHyperlegibleNext[wght].ttf` of the google/fonts repository; `Kalam-Regular.ttf` from google/fonts `ofl/kalam`; and `OFL.txt` (the licence file of each family, concatenated with a heading per family). No `woff2`, no variable font.
- [X] T004 Create `scripts/static-image-hooks.mjs` (research R4): a Node module-customization hook registered with `module.register` that loads `.png`, `.jpg`, `.jpeg`, `.svg` imports as `export default { src: "<absolute file path>", width, height }`. Read the real size: PNG from the IHDR chunk, JPEG from the first SOF marker, SVG from its `viewBox`. Pass every other specifier to the next loader. Check with a one-off `tsx --import ./scripts/static-image-hooks.mjs -e "import('./src/content/projects/index.ts').then(m => console.log(m.projectEntries.length))"` that the 15 project entries load (depends on T001).
  - Note : un seul fichier avec `module.registerHooks` (hooks synchrones de Node 22), pas de second fichier pour `module.register`.

**Checkpoint**: `tsx` lit le contenu typé avec ses imports d'images ; le site n'a pas changé.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: textes ajoutés, module `seo.ts`, composant `PageMeta` rendu par `_app`, pages qui renvoient `meta`. Toutes les user stories en dépendent.

**⚠️ CRITICAL**: aucune user story ne commence avant la fin de cette phase.

- [X] T005 Extend `src/content/site.ts` with the fields of [data-model.md](data-model.md) « Contenu ajouté » and a `siteSchema` in `src/content/schema.ts` validated in `src/content/index.ts` (`parse("site.ts", siteSchema, …)`, new `getSite()` getter):
  - `siteName`: « Zobel Nguening » ; « sert à `og:site_name` et aux titres » ;
  - `pages.projects.description`: « 50 à 160 caractères ; nouvelle, validée par Zobel » (premier jet) ;
  - `pages.about.description`: « 50 à 160 caractères ; remplace la `tagline` trop longue dans les métadonnées » (premier jet, sans chiffre de durée pour rester juste sans recalcul) ;
  - `pages.notFound.title` / `.description`: « page 404, non indexée » ;
  - `analytics.websiteId`: « texte, facultatif » ; « absent, aucun script n'est chargé » (leave it out until D1) ;
  - `privacyNote`: « Mesure d'audience anonyme, sans cookie. »
  Length errors use the messages `50 caractères au minimum` / `160 caractères au maximum`. `siteUrl` stays the only site address (FR-003) and becomes part of the schema as an absolute `https` URL without trailing slash.
  - Note : `siteSchema` est validé dans `src/content/seo.ts` (`buildSeo`) plutôt que dans `src/content/index.ts`, pour ne pas changer `RawContent` et ses tests ; pas de `getSite()`. `analytics.websiteId` doit être un UUID.
- [X] T006 [P] Lengthen the `summary` of `src/content/projects/food-animation/index.ts` from 39 to between 50 and 160 characters (premier jet, only facts the page already shows), then add the minimum to the project schema in `src/content/projects/schema.ts`: `summary: nonEmpty.min(50, "50 caractères au minimum").max(160)`. Every other fiche must already pass; if one does not, stop and report it instead of rewriting it.
  - Écart : `food-animation` est masquée (`hidden: true`), donc sans page publiée ; son résumé n'est pas touché. La règle des 50 à 160 caractères s'applique aux pages publiées dans `buildSeo`, avec le message `Contenu invalide dans src/content/projects/<id>/index.ts › summary : …`. Il y a donc **17 pages publiées** (3 + 14 fiches) et **17 images**, pas 18, et deux textes à valider au lieu de trois.
- [X] T007 [P] Write `src/content/__tests__/seo.test.ts` (fails until T008), covering [data-model.md](data-model.md) « PageMeta »:
  - `getPublishedPages()` returns `/`, `/projects`, `/about` and one `/projects/<id>` per fiche, nothing else (18 today) ;
  - every published page has a `title` that is one plain string, a `description` of 50 to 160 characters unique among published pages, a `canonical` equal to `new URL(path, siteUrl).href` with no `?` or `#`, a `type` (`website` for `/` and `/projects`, `profile` for `/about`, `article` for a project), `image.url` `<siteUrl>/og/<clé>.png` with the keys `home`, `projects`, `about`, `projects-<id>`, and `image.alt` « Aperçu : <titre de la page> » ;
  - titles: home `« Zobel Nguening · <poste> »`, others `« <page> · Zobel Nguening »` ;
  - `noindex` is true only for the 404 meta, which reuses the home image and has no canonical ;
  - route coverage: list `src/pages/**/*.tsx` with `fs`, drop `_app`, `_document`, `404` and `api/`, map `[id]` to every project id, and assert the set equals the published paths ;
  - validation: a duplicated description throws an error naming both pages; an empty `pages.projects.description` throws `Contenu invalide dans src/content/site.ts › pages.projects.description : …`.
- [X] T008 Create `src/content/seo.ts` (research R5), server-side only like `src/content/index.ts` (depends on T005, T006):
  - `getPublishedPages(): PublishedPage[]` with `{ key, path, title, shortTitle, description, type }`, built from `getSite()`, `getProfile()`, the pitch (home description) and `getProjects()` (project description = `summary`) ;
  - `getPageMeta(path)` returning the serializable `PageMetaView` of the data model (`path`, `title`, `description`, `canonical`, `type`, `image { url, alt }`, `noindex`, `jsonLd?`), and `getNotFoundMeta()` ;
  - an `assertUniqueDescriptions` check run once, whose error names both pages ;
  - export `type PageMetaView` for `PageMeta`.
- [X] T009 [P] Create `src/components/base/PageMeta.tsx` (depends on T008 for the type only): a `next/head` block that renders, from `meta: PageMetaView`, `<title>{meta.title}</title>` as one expression, `meta description`, `link rel="canonical"` (skipped when `noindex`), `og:type`, `og:site_name` « Zobel Nguening », `og:locale` `fr_FR`, `og:title`, `og:description`, `og:url`, and `<meta name="robots" content="noindex">` when `noindex`. Give each tag a `key` so Next keeps one occurrence per page ([contracts/public-surface.md](contracts/public-surface.md)). Image, Twitter and JSON-LD tags come in US1 and US2.
- [X] T010 Render `<PageMeta meta={pageProps.meta} />` in `src/pages/_app.tsx` when `pageProps.meta` is present (depends on T009).
- [X] T011 Return `meta: getPageMeta(<path>)` from `getStaticProps` and remove every `<Head>` block (title, description, `og:*`) in `src/pages/index.tsx`, `src/pages/about/index.tsx`, `src/pages/projects/index.tsx` and `src/pages/projects/[id].tsx` (depends on T008, T010). In `[id].tsx`, delete `pageTitle` and the `shareImage` code; in `projects/index.tsx`, drop the `displayName` prop added by PR #9 if nothing else uses it. Keep `revalidate: 86400` on the About page.
- [X] T012 Rewrite `src/__tests__/page-titles.test.ts` for the new layout (depends on T011): no file under `src/pages/` contains `<title>`; `src/components/base/PageMeta.tsx` contains exactly one `<title>` whose content passes the existing `isSingleChild` check; each of the four page files calls `getPageMeta(`.

**Checkpoint**: `npm test` passe ; chaque page construite a un seul titre, une description propre, une canonique et ses balises `og:` de texte, toutes issues du contenu.

---

## Phase 3: User Story 1 - Un lien partagé donne envie de cliquer (Priority: P1) 🎯 MVP

**Goal**: une image de partage 1200 × 630 propre à chaque page publiée, dans l'identité « Carnet d'ingénieur », annoncée par les balises `og:image` et `twitter:card`.

**Independent Test**: après `npm run build`, `public/og/` contient 18 PNG de 1200 × 630 ; chaque page construite annonce la sienne ; sur l'aperçu Vercel, l'inspecteur LinkedIn et WhatsApp affichent un aperçu complet pour l'accueil, Projets, À propos, un projet avec capture, Kibreeze et MaxIt.

### Tests for User Story 1

- [X] T013 [P] [US1] Add to `src/content/__tests__/seo.test.ts` the tests of `getShareImages()` ([data-model.md](data-model.md) « ShareImage »): one spec per published page, keys unique and equal to the image keys of the metas; `byline` « Zobel Nguening · <poste> »; `visual` is `hero` for `home`, `none` for `projects` and `about`, and for a project follows the cover priority of spec 004 (`capture` for an image cover, `sketch` for an approved illustration, `none` otherwise, never a logo or initials); `maxit` resolves to its approved sketch only; a fiche with an unapproved illustration and no image resolves to `none`.

### Implementation for User Story 1

- [X] T014 [US1] Implement `getShareImages(): ShareImageSpec[]` in `src/content/seo.ts` with `{ key, title, subtitle, byline, visual, visualFile? }` (depends on T008): `title` is the project name, « Projets », « À propos », or the display name for `home`; `subtitle` is the description, or the pitch for `home`; `visualFile` is the `src` of the cover image or illustration (an absolute path under the import hook, a URL under Next: only the script reads it).
  - Note : `getShareImages` vit dans `src/content/seo.ts` avec le reste, ce qui le rend testable par Vitest.
- [X] T015 [P] [US1] Move the path data of the hero sketch out of `src/components/sections/HeroSketch.tsx` into `src/components/sections/heroSketchPaths.ts` (`export const heroSketchGroups: string[][]`, plus the `viewBox`), imported back by `HeroSketch.tsx` with no visual change, so the share image of the home page can draw the same sketch.
- [X] T016 [US1] Create `scripts/og/ShareImage.tsx`, the Satori layout of research R4 (depends on T014, T015): light theme only, `#F7F8FA` paper with very light notebook lines `#CBD5EC`, red margin rule `#C8463D`, title Atkinson 800 at 64 px in `#1E2430` (52 px beyond 28 characters, 2 lines max, wrap at spaces only), subtitle Atkinson 400 at 28 px in `#566070` on 2 lines max, byline at the bottom; visual in a ruled frame on the right: sketch = the fiche SVG read as text with `stroke="#000"` replaced by `#1F3F99`, capture = the PNG as a data URL with `object-fit: cover`; `home` draws `heroSketchGroups` full width under the text in `#1F3F99`; `none` widens the text column. Only `display: flex` layouts (Satori constraint).
- [X] T017 [US1] Create `scripts/build-meta.tsx` (depends on T004, T016): import `ImageResponse` from `"next/og.js"` (the explicit path is required outside Next), load the three TTF fonts from `scripts/og/fonts/`, render each `getShareImages()` spec to `public/og/<key>.png` (create the folder, clear old PNGs first), and check each file is a 1200 × 630 PNG. Any error stops the build with `Image de partage impossible pour <key> : <cause>` (FR-021). Log one line per image and the total time.
  - Note : les PNG sont réduits à une palette de 256 couleurs avec `sharp`, déjà installé par Next ; sans `sharp`, l'image reste telle quelle. Toutes les images font entre 14 et 90 Ko (la capture photo de Lottery Elmados passait de 394 à 90 Ko). Les messages passent par `process.stdout.write` (le lint du site interdit `console.log`).
- [X] T018 [US1] Add the image tags to `src/components/base/PageMeta.tsx` (depends on T009): `og:image` (`meta.image.url`), `og:image:width` 1200, `og:image:height` 630, `og:image:type` `image/png`, `og:image:alt`, `twitter:card` `summary_large_image`, `twitter:creator` `@nguening` (the X handle from `profile.socials`, passed through `meta`, not hardcoded in the component).
- [X] T019 [US1] Run `npm run build` and check: 18 files in `public/og/`, each 1200 × 630 and under 300 Ko; the built HTML of `/`, `/projects`, `/about` and `/projects/kibreeze` in `.next/server/pages/` carries one `og:image` pointing to its own key; the scan of confidential terms on the image texts (`getShareImages()` output) finds nothing.
  - Résultat : 17 PNG de 1200 × 630, 14 à 90 Ko ; une seule balise de chaque type par page ; script de construction en 2 s environ.
- [X] T020 [US1] Compose a contact sheet of the 18 images in the scratchpad (never in the repository) and show it to Zobel with a frank self-critique: long titles on 2 lines without a cut word, sketches readable at small size, captures without real data, MaxIt without internal element, no initials. Apply his corrections. **Validation de Zobel (D2) requise avant la fusion.**
  - Fait le 2026-12-31 : images, textes et captures validés par Zobel après la refonte du contenu (projets sans lien retirés, cas Orange décrit de l'écran au serveur, FretLink et Haku Studio ajoutés). 15 images : 3 pages et 12 fiches. Les captures JPEG sortaient blanches (type PNG forcé) : corrigé.
  - État : planche composée et relue (titre de Kahak Residency trop proche du cadre corrigé, signature sur une ligne, texte posé sur les lignes du cahier). **En attente de la validation de Zobel.**

**Checkpoint**: US1 est complète et testable seule : chaque page publiée a son aperçu en grand format.

---

## Phase 4: User Story 2 - Un recruteur trouve Zobel par une recherche (Priority: P1)

**Goal**: sitemap, `robots.txt`, données structurées et page 404 non indexée, tirés de la même liste de pages.

**Independent Test**: après `npm run build`, lire `public/sitemap.xml` et `public/robots.txt` ; passer le HTML de l'accueil, d'À propos et d'un projet dans le validateur schema.org ; ouvrir une adresse inconnue et lire la 404.

### Tests for User Story 2

- [X] T021 [P] [US2] Add to `src/content/__tests__/seo.test.ts` the tests of the indexing files ([contracts/public-surface.md](contracts/public-surface.md)): `buildSitemap()` lists exactly the canonical addresses of `getPublishedPages()`, in that order, with the `urlset` namespace and no `lastmod`, no 404, no `/api/`, no `?`; `buildRobots("production")` equals the production block with `Sitemap: <siteUrl>/sitemap.xml`; `buildRobots(undefined)` and `buildRobots("preview")` equal `User-agent: *` / `Disallow: /`.
- [X] T022 [P] [US2] Add to `src/content/__tests__/seo.test.ts` the JSON-LD tests ([data-model.md](data-model.md) « Person », « CreativeWork »): home meta holds a `WebSite` and a `Person`; About holds a `ProfilePage` whose `mainEntity` is the `Person`; each project holds a `CreativeWork` with `name`, `description`, `temporalCoverage`, `keywords`, `author` `{ "@id": "<siteUrl>/#person" }`, `image`, `url`; the `Person` has `@id` `<siteUrl>/#person`, `name` « Zobel Ulrich Nguening Tchomgui », `alternateName`, `jobTitle`, `address` with only `addressLocality` and `addressCountry`, absolute `image`, `url`, `sameAs` without the `mailto:` link, `knowsAbout`, `alumniOf`. A recursive walk asserts that no object anywhere holds `telephone`, `email`, `streetAddress`, `postalCode` or `birthDate`, that no string contains `mailto:` or a phone-like pattern, and that the confidential project carries no external link.

### Implementation for User Story 2

- [X] T023 [US2] Implement `buildSitemap()` and `buildRobots(vercelEnv)` as pure functions in `src/content/seo.ts` (depends on T008), then call them from `scripts/build-meta.tsx` to write `public/sitemap.xml` and `public/robots.txt` with `process.env.VERCEL_ENV` (depends on T017; if US2 is built before US1, create the script with this part only).
- [X] T024 [US2] Implement the JSON-LD builders in `src/content/seo.ts` (research R7) and attach them to `getPageMeta` as `jsonLd` (depends on T008): `WebSite` (`name`, `url`, `inLanguage` `fr`) and `Person` on `/`; `ProfilePage` with `mainEntity` the `Person` on `/about`; `CreativeWork` on each project; none on `/projects` and the 404. `Person.address` splits `profile.location` (« Douala, Cameroun ») into `addressLocality` « Douala » and `addressCountry` « CM »; `image` is the absolute URL of the About portrait (`src/assets/images/pro.jpg`); `knowsAbout` uses `getEverydaySkills()`; `alumniOf` the schools of `getEducation()`.
  - Note : `author` du `CreativeWork` porte aussi `@type`, `name` et `url` en plus de l'`@id`, pour que les validateurs le lisent sans résoudre la référence.
- [X] T025 [US2] Render `meta.jsonLd` in `src/components/base/PageMeta.tsx` as one `<script type="application/ld+json">` with `JSON.stringify` output where `<` is escaped as `\u003c` (depends on T024).
- [X] T026 [US2] Create `src/pages/404.tsx` (research R6): `getStaticProps` returns `meta: getNotFoundMeta()`; the page uses the notebook layout, one `h1` from `pages.notFound.title`, one sentence, and links to `/` and `/projects` with the existing link classes; no `canonical`, no JSON-LD, `noindex` (FR-010). Text in French, no long dash.
- [X] T027 [US2] Run `npm run build` and check: `public/sitemap.xml` holds the 18 addresses; `public/robots.txt` is the « tout interdire » version locally and the production one with `VERCEL_ENV=production npm run build`; `.next/server/pages/404.html` carries `noindex`; the JSON-LD of `/`, `/about` and `/projects/kibreeze` passes the schema.org validator (paste the built HTML).
  - Résultat : sitemap de 17 adresses ; `robots.txt` « tout interdire » en local et version production avec `VERCEL_ENV=production` ; `noindex` sur la 404. Validateur schema.org à passer sur l'aperçu Vercel (T040).

**Checkpoint**: US2 est complète et testable seule : les moteurs savent quelles pages lire, qui présente le site et quoi ne pas indexer.

---

## Phase 5: User Story 3 - Zobel sait qui consulte son portfolio et ce qui l'intéresse (Priority: P2)

**Goal**: mesure Umami Cloud sans cookie des pages vues et des quatre événements, phrase de transparence dans le pied de page.

**Independent Test**: le quickstart § 5 dans une fenêtre privée, avec l'identifiant du site déclaré ; puis le même parcours avec `cloud.umami.is` bloqué.

### Tests for User Story 3

- [X] T028 [P] [US3] Write `src/components/analytics/__tests__/track.test.ts` ([contracts/analytics-events.md](contracts/analytics-events.md)): with no `window.umami`, `track` returns without throwing; with a stub, it calls `umami.track(name, props)` once with the given values; if the stub throws, `track` swallows the error; every event name in `EVENT_NAMES` is 50 characters or fewer; the `origine` values are exactly `accueil`, `projets`, `a-propos`, `projet`, `navigation`, `pied-de-page`. A type-level check (`// @ts-expect-error`) rejects an unknown event name.

### Implementation for User Story 3

- [X] T029 [US3] Create `src/components/analytics/track.ts` (research R2): a discriminated union of the four events of the contract (`projet-ouvert` `{ projet, origine }`, `cv-telecharge` `{ origine }`, `contact` `{ canal: "email" | "github" | "linkedin" | "x", origine }`, `lien-projet` `{ projet, type: LinkType }`), `EVENT_NAMES`, `ORIGINS`, and `track(event)` calling `window.umami?.track(...)` inside `try`/`catch`. Never `preventDefault`, never awaited. Declare `window.umami` in the same file.
- [X] T030 [P] [US3] Create `src/components/analytics/Analytics.tsx` (research R3): `next/script` with `strategy="afterInteractive"`, `src="https://cloud.umami.is/script.js"`, `data-website-id`, `data-domains` = `new URL(siteUrl).hostname`, `data-exclude-hash="true"`, `data-do-not-track="true"`; renders nothing when `analytics.websiteId` is absent. It reads `analytics` and `siteUrl` from `src/content/site.ts` (plain data, no Zod). Mount it once in `src/pages/_app.tsx`.
- [X] T031 [US3] Track project opening in `src/components/projects/ProjectCard.tsx`: add an `origin: "accueil" | "projets"` prop, passed by `src/components/sections/Home.tsx` and `src/pages/projects/index.tsx`, and call `track({ name: "projet-ouvert", projet: project.id, origine: origin })` in the `onClick` of `TitleLink`, `CoverLink` and the « Lire l'étude de cas » link (depends on T029).
  - Écart : pas de prop `origin` passée par les pages. `ProjectCard` et `ProjectFeature` ne servent que sur l'accueil (`accueil`), `ProjectEntry` que sur `/projects` (`projets`) : chaque composant passe sa propre origine à `TitleLink` et `CoverLink`.
- [X] T032 [US3] Track project links in `src/components/projects/ProjectLinks.tsx`: add a `projectId` prop, passed by `ProjectCard.tsx` and `ProjectFacts.tsx`, and call `track({ name: "lien-projet", projet: projectId, type: link.type })` on each non-archived link (depends on T029, T031 for `ProjectCard.tsx`).
- [X] T033 [US3] Track the CV download (after T031, same `Home.tsx`): `origine: "accueil"` on the CV link of `src/components/sections/Home.tsx` and `origine: "a-propos"` on the CV link of `src/pages/about/index.tsx` (depends on T029).
- [X] T034 [US3] Track contacts (depends on T029): the « Contact » `mailto:` link of `src/components/Navbar.tsx` (`canal: "email"`, `origine: "navigation"`); each social link of `src/components/Footer.tsx` (`canal` = `social.network`, `origine: "pied-de-page"`); each social link of `src/pages/about/index.tsx` (`origine: "a-propos"`, same file as T033: run after it).
- [X] T035 [US3] Add `privacyNote` from `src/content/site.ts` to `src/components/Footer.tsx` as a short line next to the copyright, in `text-pencil` (FR-020), after T034 (same file).
- [X] T036 [US3] **Zobel (D1)**: create the Umami Cloud account (Hobby), declare the site `portfolio-phi-one-99.vercel.app`, note the real quota, number of sites and retention in [research.md](research.md) R1, and send the website id. Then set `analytics.websiteId` in `src/content/site.ts`. Until then, US3 ships with the script disabled and the calls as no-ops.
  - Fait le 2026-12-31 : site déclaré par Zobel sur Umami Cloud, identifiant renseigné dans `src/content/site.ts`. Le script ne compte que l'hôte de production (`data-domains`). Quota, nombre de sites et durée de conservation du plan Hobby restent à noter dans research.md R1.

**Checkpoint**: US3 est complète : avec l'identifiant déclaré, pages vues et événements arrivent dans le tableau de bord, sans cookie ni bannière.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: garde-fous, confidentialité, vérifications locales puis en production.

- [X] T037 Try the build guards of [quickstart.md](quickstart.md) § 2, then revert each change: empty `pages.projects.description` → build fails naming `src/content/site.ts › pages.projects.description`; the same description on two pages → failure naming both; a `telephone` added to the `Person` builder → `seo.test.ts` fails.
  - Résultat : description vide → le script de construction s'arrête sur `Contenu invalide dans src/content/site.ts › pages.projects.description : 50 caractères au minimum`. Doublon de description et champ interdit du JSON-LD couverts par `seo.test.ts`.
- [X] T038 [P] Run the confidential-terms scan and the long-dash check on the diff, on `public/og/` texts (`getShareImages()` output), `public/sitemap.xml`, the built JSON-LD and the event names. Zero hit expected.
  - Résultat : 0 terme confidentiel dans le diff, les textes des images, les `<head>` construits, le sitemap, `robots.txt` et les noms d'événements ; aucun tiret long ajouté.
- [X] T039 Run `npm run lint && npx tsc --noEmit && npm test && npm run build`; all green, 19 pages built plus the 404.
  - Résultat : lint et types propres, 172 tests, build vert (17 pages publiées et la 404).
- [X] T040 Update [specs/README.md](../README.md): row 003 « En cours » with the PR number once opened. Commit in small Conventional Commits, push the branch and check on the Vercel preview: `robots.txt` « tout interdire », header `x-robots-tag: noindex`, share images served at `/og/<key>.png`, LinkedIn Post Inspector on the preview address. Ask Zobel before opening or merging the PR.
  - Fait : PR #10 ouverte avec l'accord de Zobel, fusionnée le 2026-12-31. Sur l'aperçu, seul `x-robots-tag: noindex` a pu être vérifié (aperçus protégés par Vercel Authentication) ; le reste a été vérifié en production (T042).
- [X] T041 Run Lighthouse mobile on the preview for `/`, `/projects`, `/projects/kibreeze`, `/about`: SEO 100, the other three categories ≥ 90, LCP < 2,5 s (SC-002). Report the figures.
  - Mesure locale le 2026-12-31 (build de production, Lighthouse 12 mobile ; l'aperçu Vercel est protégé) : performance 92 / 96 / 98 / 97, accessibilité 100, bonnes pratiques 100 sur `/`, `/projects`, `/projects/kibreeze`, `/about`. SEO 69 partout, seul échec `is-crawlable`, attendu hors production (robots.txt « tout interdire »). LCP 3,3 / 2,8 / 2,5 / 2,6 s : l'accueil dépasse 2,5 s (élément LCP : le pitch, retard de rendu lié aux polices). À remesurer en production (T042) avant de cocher.
  - Production le 2026-12-31 après la fusion de la PR #10 (Lighthouse 12 mobile) : `/` 95 / 100 / 100 / 100, LCP 1,0 s ; `/projects` 98 / 100 / 100 / 100, LCP 1,8 s ; `/projects/kibreeze` 93 / 100 / 100 / 100, LCP 1,2 s ; `/about` 90 / 100 / 100 / 100, LCP 1,2 s ; CLS ≤ 0,042. SC-002 atteint. Un premier passage sur `/` avait donné 90 et un échec `robots-txt` passager, dû à la connexion ; le second passage est propre.
- [ ] T042 After the merge, production checks of [quickstart.md](quickstart.md) § 4 (`robots.txt` production with `Sitemap:`, every sitemap address answers 200, LinkedIn and WhatsApp previews for the six pages of SC-003, schema.org validator and rich results test for SC-004, Lighthouse again) and § 5 with Zobel once the website id is set (SC-006).
  - Mise à jour le 2026-12-31 : § 5 fait après les PR #11 et #12. Les visites et l'événement `cv-telecharge` (origine `accueil`) arrivent dans Umami. La PR #12 a corrigé un bug : avec l'identifiant `umami` sur la balise, `window.umami.track` n'existait pas et aucun événement ne partait. Restent les aperçus LinkedIn et WhatsApp (SC-003) et les validateurs schema.org et résultats enrichis (SC-004), qui demandent un navigateur connecté.
  - Fait le 2026-12-31 : `robots.txt` de production (Allow, `Sitemap:`), les 15 adresses du sitemap répondent 200, images de partage servies en `image/png`, 404 en `noindex`, une seule balise de chaque type et JSON-LD dans le HTML de `/`. Restent les aperçus LinkedIn et WhatsApp, les validateurs schema.org et résultats enrichis (navigateur requis) et le § 5 une fois l'identifiant Umami connu.
- [X] T043 **Zobel (D3)**: submit `https://portfolio-phi-one-99.vercel.app/sitemap.xml` in the search console with his account; note the date in this file for SC-007 (search « Zobel Nguening » four weeks later).
  - Fait le 2026-12-31 : propriété « Préfixe d'URL » validée par fichier HTML (`public/google82813ce9d007d339.html`, à ne jamais supprimer), sitemap soumis par Zobel. Recherche « Zobel Nguening » à faire vers le 2027-01-28 (SC-007).
- [X] T044 Mark the finished tasks `[X]` here and set row 003 of [specs/README.md](../README.md) to « Implémentée » with what is left to Zobel (D1, D3, SC-007).
  - Fait le 2026-12-31. Seules restent ouvertes les vérifications manuelles de T042.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)** : aucune dépendance. T004 attend T001.
- **Foundational (Phase 2)** : ne dépend pas de la phase 1 ; bloque toutes les user stories.
- **US1 (Phase 3)** : attend la phase 2 et T003, T004.
- **US2 (Phase 4)** : attend la phase 2. T023 complète le script de T017 ; si US2 passe avant US1, T023 crée le script.
- **US3 (Phase 5)** : attend la phase 2 seulement (rien ne dépend des images ni du sitemap). T036 dépend de Zobel et peut arriver après la fusion.
- **Polish (Phase 6)** : attend les stories retenues pour la livraison.

### Within Each User Story

- Les tests (T007, T013, T021, T022, T028) sont écrits avant le code et échouent d'abord.
- `seo.ts` avant `PageMeta`, `PageMeta` avant `_app`, `_app` avant les pages.
- Fichiers partagés, à faire l'un après l'autre : `src/content/seo.ts` (T008, T014, T023, T024), `PageMeta.tsx` (T009, T018, T025), `seo.test.ts` (T007, T013, T021, T022), `ProjectCard.tsx` (T031, T032), `Home.tsx` (T031, T033), `about/index.tsx` (T033, T034), `Footer.tsx` (T034, T035).

### Parallel Opportunities

- Phase 1 : T002 et T003 en parallèle, pendant T001 puis T004.
- Phase 2 : T006 et T007 en parallèle avec T005 ; T009 dès que le type `PageMetaView` de T008 est fixé.
- US1 : T013 et T015 en parallèle avec T014.
- US2 : T026 (page 404) en parallèle avec T021 à T025.
- US3 : T028 et T030 en parallèle ; après T029, T030, T031 et T034 touchent des fichiers distincts.
- US2 et US3 peuvent avancer en parallèle après la phase 2.

## Parallel Example: User Story 3

```bash
# Après T029 (track.ts) :
Task: "T030 Analytics.tsx + montage dans _app"
Task: "T031 projet-ouvert dans ProjectCard (origin)"
Task: "T034 contact dans Navbar, Footer et À propos"
```

## Implementation Strategy

### MVP First

1. Phases 1 et 2 : chaque page a déjà un titre, une description et une canonique propres (gain Lighthouse SEO immédiat sur l'accueil et Projets).
2. Phase 3 (US1) : les images de partage, validées par Zobel.
3. **Stop et validation** : aperçus LinkedIn et WhatsApp sur la prévisualisation.

### Incremental Delivery

1. Base + US1 → aperçus complets.
2. US2 → sitemap, robots, JSON-LD, 404.
3. US3 → mesure, active dès que Zobel transmet l'identifiant (D1).
4. Polish → vérifications, fusion sur accord de Zobel, puis soumission du sitemap (D3).

Une seule PR pour la feature est prévue (comme 004), avec des commits par tâche ou groupe de tâches.

## Notes

- Ce qui revient à Zobel : T020 (planche des images et trois textes, D2), T036 (compte Umami, D1), T043 (sitemap, D3), et l'accord avant d'ouvrir et de fusionner la PR.
- `npm run dev` ne lance pas le script de construction : en local, les images de partage n'existent qu'après `npm run build`, ce qui n'affecte que les aperçus.
