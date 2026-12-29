---
description: "Task list for 004-ui-ux-refresh"
---

# Tasks: Refonte UI/UX « Carnet d'ingénieur »

**Input**: Design documents from `specs/004-ui-ux-refresh/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Tests**: inclus. Le plan (Technical Context) et research R9 exigent des tests Vitest du schéma de l'illustration, de la priorité du visuel, des compétences du quotidien, des contrastes des tokens, du contenu des SVG et des projets mis en avant avec un visuel.

**Organization**: une phase par user story dans l'ordre du plan (« Ordre de livraison ») : US2 avant US1, car les croquis des projets mis en avant doivent être validés par Zobel le plus tôt possible.

## Format: `[ID] [P?] [Story] Description`

- **[P]** : peut tourner en parallèle (fichier différent, aucune dépendance sur une tâche non terminée)
- **[Story]** : user story concernée (US1 à US5)

## Règles communes à toutes les tâches

- Le dépôt GitHub est **public** : aucun croquis ne contient de texte, de logo, de nom d'offre, de chiffre ni d'élément d'interface réel ; MaxIt reçoit un écran de mini app générique (FR-009). Aucun nom, lieu ou date lié au mariage.
- Un croquis n'est marqué `approved: true` qu'après la validation explicite de Zobel, croquis par croquis (FR-025). Ne jamais l'ajouter de soi-même.
- Les composants n'importent jamais `src/content/projects/load.ts`, `src/content/projects/schema.ts` ni `zod`. Seuls `getStaticProps` et `getStaticPaths` appellent le chargeur.
- Erreurs de contenu au format des specs 001 et 002 : `Contenu invalide dans src/content/<fichier> › <chemin> : <message>`.
- Aucun tiret long (—) dans les textes affichés. Code, identifiants et commits en anglais ; textes du site en français.
- Couleurs : uniquement les tokens de [data-model.md](data-model.md) (`paper`, `graphite`, `pencil`, `ink`, `rule`, `margin`, `context-<id>-bg/-fg`). Plus aucune classe `slate-*`, `gray-*`, `primary*` ni `font-barlow*` à la fin de la feature.
- Une seule animation non déclenchée par le visiteur sur tout le site : le tracé du croquis du hero (FR-019). Les survols ne changent que la couleur et le soulignement.

---

## Phase 1: Setup

**Purpose**: polices et tokens, sans encore changer la mise en page des pages.

- [X] T001 Load the fonts with `next/font/google` in `src/pages/_app.tsx` (research R2): `Atkinson_Hyperlegible_Next` (variable, `subsets: ["latin", "latin-ext"]`, `display: "swap"`, `variable: "--font-sans"`) and `Kalam` (`weight: "400"`, `subsets: ["latin", "latin-ext"]`, `display: "swap"`, `variable: "--font-hand"`). Apply both `.variable` classes to the root wrapper (or to `<html>` through `_document.tsx` if the variables must also reach portals) and replace `font-barlow` with `font-sans`, `bg-white dark:bg-slate-900` with `bg-paper text-graphite`. If `Atkinson_Hyperlegible_Next` is missing from the installed `next/font` export list, stop and report: do not fall back to another font silently.
  - Note : `next/font` n'a pas de métriques pour Atkinson Hyperlegible Next (avertissement au build). Repli « Atkinson Fallback » déclaré dans `globals.css` (Arial, `size-adjust` 99,94 %, `ascent-override` 98,45 %, `descent-override` 31,62 %), valeurs lues dans le woff2 avec fontTools selon la formule de `next/font`.
- [X] T002 Rewrite the theme block of `src/styles/globals.css` (research R1, data-model « Tokens de design »):
  - remove the five Barlow `@font-face` rules and `--font-barlow*` ;
  - remove `--color-primary` and `--color-primary-strong` ;
  - declare in `@theme` the light values: `--color-paper: #F7F8FA`, `--color-graphite: #1E2430`, `--color-pencil: #566070`, `--color-ink: #1F3F99`, `--color-rule: #CBD5EC`, `--color-margin: #C8463D` ;
  - declare the twelve context tokens `--color-context-<id>-bg` / `-fg` with the light values of the research R1 table (`orange-cameroun` `#FBE9DF` / `#8A3A12`, `employer` `#E3EAF8` / `#24448F`, `client` `#DDF0F1` / `#1D5E66`, `freelance` `#ECE6F7` / `#563C8F`, `personal` `#E2F1E6` / `#2A6440`, `challenge` `#F6E4EC` / `#8A2F59`) ;
  - override every token under `.dark` with the dark values (`#141B26`, `#E7EAF0`, `#A2ABBA`, `#A9BDFF`, `#2B3A52`, `#E27D72`, then `#3A2418` / `#F2B596`, `#1C2840` / `#AFC3F2`, `#15302F` / `#99D3D8`, `#271F3A` / `#C7B6EE`, `#18301F` / `#A6D8B4`, `#36202A` / `#EDB0CB`) ;
  - declare the type scale `--text-xs: 14px` … (14, 17, 21, 28, 36, 48, 60 px) with body at 17 px, `line-height: 1.6`, and a global `:focus-visible` outline of 2 px in `--color-ink` with a 2 px offset ;
  - replace the old link colours (lines using `--color-primary*`) with `--color-ink`.
- [X] T003 Delete `src/assets/fonts/` (five Barlow `.ttf` files) and replace every `font-barlowMedium`, `font-barlowBold`, `font-barlowLight`, `font-barlowItalic` class in `src/components/**` and `src/pages/**` with `font-medium`, `font-bold`, `font-light`, `italic` (depends on T001, T002). `npm run build` must pass with no reference left (`grep -rn "barlow" src` returns nothing).

**Checkpoint**: le site se construit avec les nouvelles polices et le papier froid ; la mise en page n'a pas encore changé.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: modèle de l'illustration, visuel principal, couleurs de contexte en tokens, briques de mise en page. Testé avant tout changement de page.

**⚠️ CRITICAL**: aucune user story ne commence avant la fin de cette phase.

- [X] T004 [P] Replace `src/content/projects/__tests__/contexts.test.ts` with `src/styles/__tests__/tokens.test.ts`: read `src/styles/globals.css` with `fs`, extract the `--color-*` values of the `@theme` block and of the `.dark` block, and assert with the WCAG relative-luminance formula (keep the `luminance` helper of the old test):
  - `graphite`, `pencil` and `ink` on `paper` ≥ 4.5:1 in both themes ;
  - each `context-<id>-fg` on its `context-<id>-bg` ≥ 4.5:1 in both themes, for the six contexts of `projectContextValues` ;
  - `margin` is never used as text: assert `grep`-style that no `text-margin` class appears under `src/` ;
  - a missing token makes the test fail with its name.
- [X] T005 Remove the colours from `projectContexts` in `src/content/projects/schema.ts` (keep `label` only) and remove `contextColor` from `ProjectView` in `src/content/projects/load.ts`. Add a pure, Zod-free map `src/components/projects/contextClasses.ts` exporting `contextClasses: Record<ProjectContext, string>` (for example `"bg-context-employer-bg text-context-employer-fg"`, written in full so Tailwind sees each class). Update `src/components/projects/ProjectCard.tsx` and `src/pages/projects/[id].tsx` to use it instead of inline `style={{ backgroundColor: contextColor }}` (depends on T002).
- [X] T006 Add the `illustration` field to the project schema in `src/content/projects/schema.ts` ([data-model.md](data-model.md) « Illustration », [contracts/illustration-content.md](contracts/illustration-content.md)): `z.strictObject({ image: <StaticImageData shape>, alt, annotation?, approved? })` with:
  - `image` « obligatoire ; fichier dans le dossier de la fiche » (same StaticImageData shape as `images[].image`) ;
  - `alt` « texte, 1 à 200 caractères », empty → message `valeur vide` ;
  - `annotation` « texte, 1 à 60 caractères », too long → message `60 caractères au maximum` ;
  - `approved` « `true` » only (`z.literal(true).optional()`).
  Confidential projects may declare an illustration (no extra rule).
- [X] T007 Change the cover resolution in `src/content/projects/load.ts` (depends on T006, data-model « ProjectCover »):
  - new union `{ kind: "image"; image; alt } | { kind: "illustration"; image; alt; annotation? } | { kind: "logo"; logo } | { kind: "placeholder" }` ;
  - order: `coverIndex` image → first image → illustration **only if `approved: true`** → logo → placeholder ;
  - delete `initialsOf` and the `initials` kind ;
  - add `hasVisual: boolean` to `ProjectView`, `true` for `image` and `illustration` only ;
  - an illustration without `approved` never appears in the view (no `illustration` key at all).
- [X] T008 [P] Extend `src/content/projects/__tests__/schema.test.ts` and add `src/content/projects/__tests__/cover.test.ts` (depends on T006, T007):
  - empty `alt` → `Contenu invalide dans src/content/projects/<id>/index.ts › illustration.alt : valeur vide` ;
  - 61-character `annotation` → `… › illustration.annotation : 60 caractères au maximum` ;
  - `approved: false` rejected ;
  - priority: image beats illustration, approved illustration beats logo, unapproved illustration falls back to logo then placeholder ;
  - `hasVisual` true for image and approved illustration, false for logo and placeholder ;
  - no view contains `initials`.
- [X] T009 [P] Add `src/content/projects/__tests__/sketches.test.ts`: glob every `src/content/projects/*/sketch*.svg` and `src/components/sections/*.svg` if any, and fail with the file name when the content matches `<text`, `<image`, `<foreignObject`, `<script`, `font-family`, `href=` or `xlink:href`; also require a `viewBox` with a 4:3 ratio ([contracts/illustration-content.md](contracts/illustration-content.md) « Règles du fichier SVG »). Passes with zero files.
- [X] T010 [P] Create `src/components/base/Margin.tsx` (research R6): a row with a left margin column (width about 10rem at ≥ 1024 px, `text-sm text-pencil`) separated from the content by a 2 px vertical `border-margin` line; under 1024 px the margin content sits above the block, in small type, and the line becomes a short horizontal stroke. Props: `margin?: ReactNode`, `children`, `as?: "section" | "div"`, `aria-labelledby?`. Purely presentational, no content import.
- [X] T011 [P] Create `src/components/base/Annotation.tsx` (FR-020, US4 scenario 3): renders its text in `font-hand text-ink`, slightly rotated (≤ 2°, no animation). Prop `decorative?: boolean`: when true, `aria-hidden="true"`; otherwise the text is in the accessibility tree as a normal sentence. Document in a comment the rule « au plus une annotation par écran ».
- [X] T012 Add the illustration display rules to `src/styles/globals.css` (depends on T002, research R3):
  - `.ruled` : notebook lines as a `repeating-linear-gradient` in `--color-rule` (one line every 28 px), on `--color-paper` ;
  - `.sketch` : `background-color: var(--color-ink)`, `mask-image` / `-webkit-mask-image` from a `--sketch` custom property, `mask-size: contain`, `mask-repeat: no-repeat`, `mask-position: center`, `aspect-ratio: 4 / 3` ;
  - `.hero-sketch path` : `stroke-dasharray` / `stroke-dashoffset` keyframes of about 1.4 s, run once ; under `@media (prefers-reduced-motion: reduce)` no animation and `stroke-dashoffset: 0`.

**Checkpoint**: `npm test` passe ; le chargeur ne produit plus d'initiales ; les cadres utilisent les tokens.

---

## Phase 3: User Story 2 - Chaque projet a un visuel qui raconte ce qu'il fait (Priority: P1)

**Goal**: plus aucune initiale ; les projets mis en avant reçoivent un croquis proposé à Zobel ; cartes et page projet revues.

**Independent Test**: ouvrir l'accueil, `/projects` et la page de chaque projet mis en avant ; aucun visuel principal ne montre d'initiales ; une page sans visuel n'a pas de grand bloc vide.

### Tests for User Story 2

- [X] T013 [P] [US2] Add to `src/content/projects/__tests__/registry.test.ts` the test « chaque projet mis en avant a une capture ou une illustration validée » (FR-007, research R4): for every project returned by `getFeaturedProjects()`, `hasVisual` is `true`, otherwise fail with the project id. This test is **expected to fail** until Zobel validates the sketches of Kibreeze, Connecteur360 and MaxIt (T019); mark it with `it.fails` only on the working branch if needed, never in the merged PR.
  - Note : repassé en `it()` le 2026-12-28 après la validation des croquis ; retirer `approved` du croquis de MaxIt fait échouer le test avec `projets mis en avant sans visuel validé: expected [ 'maxit' ]`.

### Implementation for User Story 2

- [X] T014 [US2] Rewrite `src/components/projects/ProjectCover.tsx` (depends on T007, T012):
  - `image` and `logo`: `next/image` as today, in a 4:3 frame with a 1 px `border-rule` ;
  - `illustration`: a `<div role="img" aria-label={alt} className="sketch">` with `style={{ "--sketch": \`url(${image.src})\` }}`, inside a `.ruled` frame; when `annotation` is set, render it below with `<Annotation>` (not decorative) ;
  - `placeholder`: the project title in `text-xl font-bold text-graphite` on a `.ruled` frame with a short `border-margin` stroke on the left, `aria-hidden` (the title is already in the card) ;
  - prop `size: "card" | "small"` for Labs entries (edge case « projet des Labs »).
- [X] T015 [US2] Rewrite `src/components/projects/ProjectCard.tsx` (FR-011, research R6, depends on T005, T014): cover first, then the title in 21 px bold (`<h3>`, link to `/projects/<id>`, underline in ink on hover), the summary, one small line « cadre, période » with the context chip from `contextClasses`, at most 5 technologies as plain text separated by commas (no pills), links grouped at the bottom through `ProjectLinks`. No shadow, no translate on hover. Long titles wrap without hiding the context and the period (edge case).
- [X] T016 [US2] Create `src/components/projects/ProjectFacts.tsx` (FR-008): an `<aside aria-labelledby>` with a `<dl>` for « Rôle », « Période », « Cadre » (chip), « Technologies » (all, as text), then the visible links through `ProjectLinks` (or « Projet non public » as today). `position: sticky` at ≥ 1024 px only.
- [X] T017 [US2] Rewrite the layout of `src/pages/projects/[id].tsx` (depends on T016): two columns at ≥ 1024 px (content left, `ProjectFacts` right), one column below with the facts right after the summary. Left column: title `<h1>`, summary, then `ProjectCover` at medium size **only when `hasVisual`**, then the gallery and the case study. Without a visual, no large block (US2 scenario 4). Keep the back link to `/projects`, the og tags and the confidentiality notice of spec 002.
- [X] T018 [P] [US2] Draw the three proposed sketches (research R3: single stroke, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`, slightly irregular freehand paths, `viewBox="0 0 400 300"`, no text) and declare them **without `approved`**:
  - `src/content/projects/kibreeze/sketch.svg` : a list of stays, a basket, then a chat bubble (the basket sent by WhatsApp) ; alt « Croquis : une liste de séjours, un panier, puis le panier envoyé dans une conversation WhatsApp » ;
  - `src/content/projects/connecteur360/sketch.svg` : a directory of profiles with a payment card and a translation arrow between two text blocks ; alt describing it ;
  - `src/content/projects/maxit/sketch.svg` : a **generic** phone with a mini app grid (no logo, no offer, no figure, no real screen element, FR-009) ; alt « Croquis : un téléphone qui affiche une grille de mini apps » ;
  - add `illustration: { image: sketch, alt, annotation? }` to each `index.ts` ; `npm test` (T009) passes.
- [X] T019 [US2] Build a validation board for Zobel: `src/pages/planche.tsx` lists every declared illustration (approved or not) with its alt and annotation, in both themes side by side, through a dedicated loader function `getAllIllustrations()` in `src/content/projects/load.ts`. `getStaticProps` returns `{ notFound: true }` when `process.env.VERCEL_ENV === "production"`, and the page sets `<meta name="robots" content="noindex">`. Then **stop and ask Zobel** to validate, request a change or refuse each sketch; add `approved: true` only to the ones he validates. The page is deleted in T044.
  - Note (2026-12-28) : planche `/planche` construite (7 croquis, deux thèmes, `noindex`, 404 en production). Zobel a validé les 7 croquis le 2026-12-28 (« les croquis sont ok, valide-les tous ») : `approved: true` sur Kibreeze, Connecteur360, MaxIt, Koli, QR Code WhatsApp, Passeport de mariage et Kahak Residency.
- [X] T020 [US2] Update the Labs list in `src/pages/projects/index.tsx` (or the component that renders challenges) to use `ProjectCover size="small"` so challenges with a placeholder stay compact.

**Checkpoint**: aucune initiale sur le site ; trois croquis proposés sur la planche ; T013 passe dès que Zobel a validé les trois croquis.

---

## Phase 4: User Story 1 - Un recruteur sait en 10 secondes qui est Zobel (Priority: P1) 🎯 MVP

**Goal**: hero avec accroche, deux actions et croquis tracé ; accueil réordonné et raccourci ; Contact dans la navigation.

**Independent Test**: à 360 × 640 et à 1440 × 900, le nom, l'accroche et les deux actions sont visibles sans défilement ; l'accueil fait au plus 2 250 px de haut à 1440 × 900 ; Contact est dans la navigation.

### Tests for User Story 1

- [X] T021 [P] [US1] Extend `src/content/__tests__/content.test.ts`:
  - `profile.pitch` « texte, 1 à 140 caractères », empty or 141 characters rejected with `Contenu invalide dans src/content/profile.ts › pitch : …` ;
  - `everyday` entries absent from `items` of the same group rejected with the group path (`… › 2.everyday.0 : « X » absent de items`) ;
  - total of `everyday` entries « compris entre 6 et 12 », 13 entries rejected with a message naming `src/content/skills.ts` ;
  - the real content passes, and no displayed text contains « — ».

### Implementation for User Story 1

- [X] T022 [US1] Add `pitch: z.string().min(1).max(140)` (« texte, 1 à 140 caractères », required) to the profile schema and `everyday: z.array(nonEmpty).optional()` to `SkillGroup` in `src/content/schema.ts`, with the cross-checks of T021 (each entry in `items`, global total between 6 and 12).
- [X] T023 [US1] Fill the content (research R8), as a first draft to be validated by Zobel:
  - `src/content/profile.ts` : `pitch: "Je conçois et livre des mini apps et des services web, de l'analyse du besoin jusqu'au suivi en production."` ;
  - `src/content/skills.ts` : `everyday` on the groups for 10 to 12 skills he uses daily, taken from the existing `items` (suggested: C#, ASP.NET Core, Laravel, React, Next.js, TypeScript, Tailwind CSS, Taro (mini programs), MySQL, Redis, Docker, Git ; adjust to the exact `items` spelling).
- [X] T024 [P] [US1] Create `src/components/sections/HeroSketch.tsx` (research R5): an inline SVG, `aria-hidden="true"`, `className="hero-sketch"`, `viewBox="0 0 400 300"`, `stroke="currentColor"` with `text-ink`, same stroke rules as T018: a phone showing a mini app, linked by a hand-drawn line to a desktop screen. Each `path` has `pathLength="1"` so the CSS of T012 can animate it. No text.
- [X] T025 [US1] Rewrite `src/components/sections/Home.tsx` (FR-001 to FR-004, research R6 and R8, depends on T010, T015, T022, T024):
  - **hero** in `Margin` (margin: « Douala ») : `<h1>` with the name, the job title once below it (« Ingénieur Logiciel Fullstack »), the pitch in 21 px, the current job in one line (« Développeur fullstack chez INGSi, en mission chez Orange Cameroun », read from the first experience entry, not hard-coded), then two actions: « Voir mes projets » (link to `/projects`, filled ink button) and « Télécharger mon CV » (link to `profile.cv.path` with `download="Zobel-Nguening-CV.pdf"`, outlined ink button). `HeroSketch` on the right at ≥ 1024 px, below the actions and smaller under 1024 px. Remove « Hey, je suis » and the tilted portrait ;
  - **projets mis en avant** : `getFeaturedProjects()` in a responsive grid of `ProjectCard` (1, 2 then 4 columns), with a link « Tous les projets » ;
  - **compétences du quotidien** : the `everyday` entries in the group order, one line of text separated by commas ;
  - **parcours court** : at most 4 lines (role, organisation, period) from the main experiences, the period in the margin column, then the link « Lire mon parcours complet » to `/about` ;
  - delete the detailed experience card, the full skills card, the « Débuts » block and the education block from the home page (they move to About in US5).
- [X] T026 [US1] Update `src/pages/index.tsx` `getStaticProps` so it passes only what the new home needs (profile with `pitch`, featured projects, everyday skills, short career lines, CV path), still serializable.
- [X] T027 [US1] Add « Contact » to the links of `src/components/Navbar.tsx` as `mailto:` + `profile.email` (FR-013), between « À propos » and the theme button; keep the existing desktop layout for now (US3 rebuilds it). Reorder the links to Projets, À propos, Contact.

**Checkpoint**: l'accueil répond aux trois questions en un écran ; la feature est démontrable à Zobel sur l'aperçu Vercel.

---

## Phase 5: User Story 3 - Naviguer sur mobile sans gêne (Priority: P2)

**Goal**: barre de navigation complète, menu mobile Popover, bouton de thème intégré.

**Independent Test**: à 360 px, aucun défilement horizontal ; le menu s'ouvre, se ferme au bouton, avec Échap, par un clic en dehors et après un choix ; le focus revient sur le bouton ; sans JavaScript, le menu s'ouvre encore.

- [X] T028 [US3] Rebuild `src/components/Navbar.tsx` ([contracts/public-surface.md](contracts/public-surface.md) « Navigation », research R7):
  - left: the small round portrait and the name « Zobel Nguening » in one link to `/` (FR-016), `aria-current="page"` on the home page ;
  - at ≥ 640 px: Projets, À propos, Contact inline, `aria-current="page"` on the current route (prefix match for `/projects/<id>`), current link underlined in ink ;
  - under 640 px: a `<button popovertarget="site-menu" aria-label="Menu">` and a `<div id="site-menu" popover>` holding the same three links, styled as a panel under the bar (paper background, `border-rule`) ;
  - the theme button is a normal flex item of the bar at every width (remove `max-sm:absolute top-24`), with `aria-pressed` and an accessible name ; keep `useTheme` ;
  - targets of at least 44 × 44 px on mobile.
- [X] T029 [US3] Close the menu after an internal navigation: in `src/components/Navbar.tsx`, subscribe to `router.events` `routeChangeStart` (or `routeChangeComplete`) and call `document.getElementById("site-menu")?.hidePopover?.()`; unsubscribe on unmount. No other script for the menu (Escape, outside click and focus return come from the Popover API).
- [X] T030 [P] [US3] Restyle `src/components/Footer.tsx` with the tokens (`text-pencil`, `border-rule`), keep the social icons and the email, remove `font-barlow*` leftovers and any `slate` or `gray` class.
- [X] T031 [US3] Check every page at 360 px for horizontal overflow (`document.documentElement.scrollWidth <= 360` in headless Chrome screenshots at 360 × 640 on `/`, `/projects`, `/projects/kibreeze`, `/about`) and fix the offending elements (long links, grids, `ProjectFacts`).
  - Note : vérifié en émulation 360 × 640 (protocole DevTools) : `scrollWidth` = 360 sur `/`, `/projects`, `/projects/kibreeze`, `/projects/maxit`, `/about`. Nom, accroche et deux actions dans le premier écran (bas du bouton CV à 564 px). Menu : Entrée ouvre, Tab entre dans les liens, Échap ferme et rend le focus, clic extérieur ferme, navigation ferme ; sans JavaScript, le menu s'ouvre.

**Checkpoint**: navigation complète sur toutes les largeurs, au doigt, au clavier et sans script.

---

## Phase 6: User Story 5 - La page À propos porte le parcours détaillé (Priority: P3)

**Goal**: tout ce que l'accueil a perdu se retrouve sur À propos.

**Independent Test**: chaque expérience, réalisation, compétence et formation de l'ancien accueil apparaît sur l'accueil refondu ou sur `/about` (SC-007).

- [X] T032 [P] [US5] Create `src/components/sections/Experience.tsx` by moving the detailed experience list out of the old `Home.tsx` (roles, organisations, periods, achievements, the « Débuts » entries): each entry in a `Margin` row with the period in the margin column, the role in bold, the organisation, then the achievements as a list. Content read from props, no content import.
- [X] T033 [US5] Rewrite `src/pages/about/index.tsx` (FR-022, US5 scenario 1), in this order: presentation (bio, tagline, portrait moved from the old hero, `next/image` with `priority` off), `Experience`, full skills by domain (every group of `skills.ts` with its label and all `items`, as text lists), education, then contact (email `mailto:`, socials through `SocialIcon`) and the CV download (same `download="Zobel-Nguening-CV.pdf"` link as the hero). Update its `getStaticProps` accordingly.
- [X] T034 [US5] Compare the content: list every experience, achievement, skill and degree rendered by the old home page (`git show master:src/components/sections/Home.tsx`) and check that each one appears in the new `/` or `/about` built HTML. Record the result in this task's note.
  - Note : contrôle automatique sur le HTML servi : chaque rôle, organisation, réalisation, groupe et compétence, diplôme et école se retrouve sur `/` ou `/about`. Hauteur de l'accueil à 1440 px : 2 080 px (SC-003).
- [X] T035 [P] [US5] Delete `src/components/sections/About.tsx` if it only holds commented-out code, after checking no file imports it.
  - Note : `About.tsx` (code commenté) supprimé, ainsi que `Title.tsx`, `Button.tsx` et `Input.tsx`, devenus inutilisés.

**Checkpoint**: aucune information du parcours n'a disparu du site.

---

## Phase 7: User Story 4 - Une identité visuelle propre à Zobel (Priority: P2)

**Goal**: annotations utiles, une seule animation, contrastes et thèmes vérifiés, plus aucun reste de l'ancienne palette.

**Independent Test**: accueil en clair et en sombre ; contrastes, une seule animation, aucune avec mouvement réduit ; aucun saut de mise en page au chargement des polices.

- [X] T036 [US4] Place the annotations (FR-020, at most one per screen): one in the margin column of the featured projects section on the home page (for example « choisis par moi », decorative), and the `annotation` of each approved illustration under its sketch. Propose their texts to Zobel with the sketches (FR-025).
  - Note : annotation retenue après la revue (T055) : « conçu et livré seul, du besoin à la prod » (`featured.note` de Kibreeze), plus « le panier part sur WhatsApp » sur la page du projet. Validées par Zobel le 2026-12-28.
- [X] T037 [US4] Remove every leftover of the old palette: `grep -rnE "slate-|gray-|primary|#fd7fa4|#be185d|bg-white|text-white" src` returns nothing except justified cases (text on an ink button uses `text-paper`). Replace with tokens in all components and pages, including `src/components/base/Button.tsx`, `Input.tsx`, `Title.tsx`, `ProjectFilters.tsx`, `ProjectLinks.tsx`, `Gallery.tsx`, `CaseStudy.tsx`.
- [X] T038 [US4] Apply the type scale everywhere (FR-017): `h1` `clamp(36px, …, 60px)` with a slightly tighter letter-spacing, `h2` 28 to 36 px, `h3` 21 px, body 17 px, small 14 px ; reading blocks limited to `max-w-[70ch]`. No other font size in the components.
- [X] T039 [US4] Check the motion rules (FR-019): grep for `transition`, `animate-`, `translate` and `@keyframes` in `src`; only the hero sketch keyframes and colour/underline transitions remain. Remove `hover:translate-y-[-3px]` and similar.
  - Note : seule animation restante : `hero-draw`. Avec `prefers-reduced-motion: reduce`, `document.getAnimations()` est vide et le tracé est complet.
- [X] T040 [US4] Check both themes in headless Chrome screenshots (light and dark, 1440 × 900 and 360 × 640) on the four pages: sketches readable, chips readable, focus outline visible in ink, no flash of the wrong theme. Send the screenshots to Zobel with the sketches.
  - Note (2026-12-28) : clair et sombre à 1440 × 900 et 360 × 640 sur `/`, `/projects`, `/projects/kibreeze`, `/projects/maxit`, `/about` : croquis lisibles, pastilles contrastées, aucun texte sous 4,5:1 (3:1 pour le grand texte) d'après un relevé des couleurs calculées, aucun débordement. Correction : voile derrière le menu mobile (`backdrop:`), qui se détachait mal en sombre ; le clic sur le voile ferme toujours le menu.

**Checkpoint**: identité complète, cohérente dans les deux thèmes.

---

## Phase 8: Croquis restants

**Purpose**: un croquis pour chaque autre projet sans capture (plan, Scale/Scope), proposé puis validé un par un.

- [X] T041 [P] Draw and declare without `approved` (same rules as T018, no text, no real interface element, no wedding name, venue or date):
  - `src/content/projects/koli/sketch.svg` (a parcel moving between two points with a tracking list) ;
  - `src/content/projects/whatsapp-qr/sketch.svg` (a QR code that opens a chat bubble) ;
  - `src/content/projects/wedding-passport/sketch.svg` (a small passport booklet with a stamp, nothing personal) ;
  - `src/content/projects/kahak-residency/sketch.svg` (a residence card with a booking calendar) ;
  - `src/content/projects/click-school/sketch.svg` (only if Zobel prefers a sketch to the current logo) ;
  with an `alt` for each, then add them to the validation board (T019).
  - Note : Click School garde son logo (pas de croquis proposé) ; à dessiner seulement si Zobel le souhaite.
- [X] T042 Ask Zobel to validate each remaining sketch and its annotation; add `approved: true` only to the validated ones; refused sketches are deleted with their `illustration` field.
  - Note : les 7 croquis validés d'un bloc, annotation de Kibreeze (« le panier part sur WhatsApp ») comprise, telle que montrée sur la planche.

---

## Phase 9: Polish & Cross-Cutting Concerns

- [X] T043 Run the `web-design-guidelines` skill on `src/components/**` and `src/pages/**` (picks up T051 of spec 002) and fix the findings.
  - Note : règles appliquées : lien d'évitement « Aller au contenu », `theme-color` des deux thèmes, `overscroll-behavior: contain` dans la galerie, `touch-action: manipulation`, `select` aux couleurs explicites. Écartées : Title Case et deuxième personne (site en français, à la première personne).
- [X] T044 Delete the validation board `src/pages/planche.tsx` and `getAllIllustrations()` once every sketch has been decided (they must not be merged).
  - Note : `src/pages/planche.tsx` et `getAllIllustrations()` supprimés après la validation ; `/planche` renvoie 404.
- [X] T045 Run the build guards of [quickstart.md](quickstart.md) section 2 (empty `alt`, `<text>` in a sketch, `approved` removed from a featured sketch, 13 everyday skills): each fails with the expected message; revert each change. Record the messages in this task's note.
  - Note : vide `alt` → `Contenu invalide dans src/content/projects/kibreeze/index.ts › illustration.alt : valeur vide` ; 13 compétences → `Contenu invalide dans src/content/skills.ts › everyday : 13 compétences du quotidien, entre 6 et 12 attendues` ; `<text>` dans `maxit/sketch.svg` → `maxit/sketch.svg contient /<text\b/i`. Après la validation, retirer `approved` de MaxIt fait échouer le test de T013 en nommant `maxit`. Fichiers restaurés.
- [X] T046 Run `npm run lint && npx tsc --noEmit && npm test && npm run build`; check the built HTML: one `<h1>` per page, no nested links, no « — » in displayed text, no initials cover, no confidential term (`grep -iwFf` with the local terms file on `.next/server/pages`).
  - Note : lint, tsc, 115 tests (+1 `it.fails`), build sans avertissement ; 20 pages HTML : un `h1` chacune, aucun lien imbriqué, aucun tiret long, aucun `initials`, 0 terme confidentiel.
- [ ] T047 Run the manual journeys 1 to 10 of [quickstart.md](quickstart.md) section 3 on the Vercel preview, including the 10-second test with 5 people (SC-001) and the home height at 1440 × 900 (≤ 2 250 px, SC-003).
- [X] T048 Run Lighthouse mobile on `/`, `/projects`, `/projects/kibreeze`, `/about` of the Vercel preview (SC-006: 4 categories ≥ 90, LCP < 2,5 s, CLS < 0,1) and paste the scores in the PR.
  - Note (2026-12-29) : Lighthouse mobile sur la production après la fusion de la PR #7. Performance / Accessibilité / LCP : `/` 99 / 96 / 1,5 s ; `/projects` 98 / 96 / 1,8 s ; `/projects/kibreeze` 100 / 100 / 1,0 s ; `/about` 100 / 100 / 1,4 s ; CLS 0 partout. Les 4 points perdus venaient de l'absence de `<title>` sur `/` et `/projects` (WCAG 2.4.2), et le titre de `/about` contenait `<!-- -->` dans le HTML serveur : corrigés, avec un test qui exige un titre formé d'un seul enfant sur chaque page. La meta description manquante relève de la spec 003.
- [X] T049 Ask Zobel to validate the pitch, the everyday skills and the annotations (research R8, spec Assumptions), then update the 004 row of `specs/README.md` to « Implémentée » after the merge.
  - Note (2026-12-29) : PR #7 fusionnée dans master ; `specs/README.md` passe 004 à « Implémentée », avec T047 et T048 encore ouvertes.
  - Note : accroche, compétences du quotidien et annotations validées par Zobel le 2026-12-28 (« les textes sont ok, valide-les aussi »). Reste la mise à jour de `specs/README.md` après la fusion.

---

## Phase 10: Revue critique de la première version (2026-12-28)

**Purpose**: Zobel a demandé « tu ne penses pas pouvoir mieux faire ». Relecture des captures, six corrections validées par Zobel (points 1 à 6).

- [X] T050 Make the margin one continuous red rule down each page: `notebook` utility in `src/styles/globals.css` (a `::before` on the edge of the 10rem column from 1024 px), applied to `/`, `/projects`, `/projects/<id>` and `/about`; `src/components/base/Margin.tsx` no longer draws a rule per block, and gets `collapseXl` for blocks set in a side column.
- [X] T051 Give the lead featured project a full row on the home page (`ProjectFeature` in `src/components/projects/ProjectCard.tsx`): summary, role, technologies, « Lire l'étude de cas » and links beside its visual, frame, period and note in the margin; the other three below in a row. Add `featured.note` « texte, 1 à 60 caractères », « une seule sur l'ensemble des fiches » to `src/content/projects/schema.ts` and `load.ts` (`featuredNote`), with tests in `cover.test.ts`; Kibreeze : « conçu et livré seul, du besoin à la prod » (from its role, to validate by Zobel).
- [X] T052 Redraw `src/components/sections/HeroSketch.tsx` as the pitch in four steps (checklist, mini app, servers, dashboard), each group drawn in turn through `--step` (one orchestrated animation, about 2.5 s, none under reduced motion).
- [X] T053 Stop showing empty frames: cards and the new notebook entries (`ProjectEntry`, `/projects`) show a visual only when `hasVisual`; links become ink text links on one line (`ProjectLinks.tsx`), « Démo hors ligne » kept for archived links (spec 002).
- [X] T054 Hide the hero sketch under 640 px so the projects start right after the first screen (title of the section at 636 px on a 360 × 640 screen).
- [X] T055 Tighten the copy: current job as « Aujourd'hui chez INGSi (Sprint Pay), en mission pour Orange Cameroun, Digital Factory. »; the decorative annotation « ceux dont je suis le plus fier » is removed; sketch annotations are hidden in lists (one handwritten note per screen).
  - Note : hauteur de l'accueil à 1440 px : 2 263 px sans croquis validés, 2 207 px avec les trois croquis mis en avant validés (mesure faite en local avec `approved` temporaire, annulé), objectif SC-003 ≤ 2 250. Aucun débordement à 360 et 1024 px. HTML généré : un `h1` par page, aucun lien imbriqué, aucun identifiant en double, aucun tiret long, 0 terme confidentiel.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)** : aucune dépendance. T003 dépend de T001 et T002.
- **Foundational (Phase 2)** : dépend de la phase 1 ; bloque toutes les user stories.
- **US2 (Phase 3)** : dépend de la phase 2. T019 (validation) bloque la réussite de T013.
- **US1 (Phase 4)** : dépend de la phase 2 et de T015 (cartes) ; peut commencer pendant que Zobel valide les croquis.
- **US3 (Phase 5)** : dépend de T027 (lien Contact) ; indépendante du reste.
- **US5 (Phase 6)** : dépend de T025 (contenu retiré de l'accueil).
- **US4 (Phase 7)** : dépend de US1, US2, US3 et US5 (relecture de toutes les pages).
- **Croquis restants (Phase 8)** : dépend de T014 et T019 ; peut tourner en parallèle de US1 à US5.
- **Polish (Phase 9)** : dépend de tout le reste ; T044 après T042.

### Dépendances externes

- **D1** : validations de Zobel (T019, T042, T049) avant la fusion.
- **D2** : PR #4 puis #5 (spec 002) fusionnées avant cette PR ; rebaser la branche ensuite.

### Parallel Opportunities

- Phase 2 : T004, T009, T010 et T011 en parallèle ; T008 dès que T006 et T007 sont faits.
- US2 : T018 (croquis) en parallèle de T014 à T017.
- US1 : T021 et T024 en parallèle de T022.
- US3 : T030 en parallèle de T028.
- US5 : T032 et T035 en parallèle.
- Phase 8 : les cinq croquis de T041 en parallèle.

## Parallel Example: User Story 2

```text
Task: "T018 Draw the Kibreeze, Connecteur360 and MaxIt sketches"
Task: "T014 Rewrite ProjectCover.tsx with the illustration mask and the ruled placeholder"
Task: "T016 Create ProjectFacts.tsx"
```

## Implementation Strategy

### Premier aperçu pour Zobel

1. Phases 1 et 2 : tokens, polices, modèle de l'illustration.
2. Phase 3 jusqu'à T019 : croquis des 3 projets mis en avant sur la planche, cartes et page projet.
3. **Arrêt** : Zobel juge la direction et les trois croquis sur l'aperçu Vercel. Si la direction ne lui convient pas, on corrige les tokens et le style des croquis avant de refaire les pages.

### Incremental Delivery

1. US1 (accueil) : la mission « 10 secondes » est remplie. 🎯 MVP
2. US3 (navigation mobile), puis US5 (À propos) : plus rien ne manque par rapport à l'ancien site.
3. US4 (identité), croquis restants, finitions et mesures.
4. Une seule PR vers `master`, après la fusion des PR #4 et #5, avec de petits commits par tâche ou groupe de tâches.
