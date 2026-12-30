# Implementation Plan: Référencement, partage et mesure d'audience

**Branch**: `003-seo-analytics` | **Date**: 2026-12-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/003-seo-analytics/spec.md`

## Summary

Rendre le portfolio lisible par les moteurs et les réseaux, et mesurable par Zobel, sans serveur ni cookie.

Approche technique :

- un module de contenu **`src/content/seo.ts`** qui construit, pour chaque page publiée, titre, description, adresse canonique, image de partage et données structurées, et qui tient la **liste des pages publiées** ; Zod valide les descriptions (50 à 160 caractères, uniques) ;
- un composant **`PageMeta`** rendu une seule fois par `_app` à partir de `pageProps.meta` : toutes les balises du [contrat](contracts/public-surface.md) au même endroit, titres compris ;
- un **script de construction** (`prebuild`) qui génère, à partir du même contenu, une image de partage PNG 1200 × 630 par page avec `next/og`, le `sitemap.xml` et le `robots.txt` (selon `VERCEL_ENV`) ;
- du **JSON-LD** : `WebSite` et `Person` sur l'accueil, `ProfilePage` sur À propos, `CreativeWork` sur chaque projet, sans téléphone ni adresse précise ;
- une **page 404** du site, non indexée ;
- la **mesure d'audience** Umami Cloud (offre gratuite) : script chargé après l'hydratation et limité au domaine de production, et une fonction `track` typée appelée sur les clics de projet, de CV, de contact et de lien de projet ;
- une phrase de transparence dans le pied de page.

## Technical Context

**Language/Version**: TypeScript 5 (strict), Node 22 LTS

**Primary Dependencies**: Next.js 16.4.6 (Pages Router, `next/head`, `next/script`, `next/og`), React 18.3, Zod 4. **Une dépendance de développement ajoutée : `tsx`**, pour exécuter le script de construction sur le contenu TypeScript (research R4). Service externe : Umami Cloud, offre Hobby (research R1).

**Storage**: fichiers du dépôt ; polices TTF statiques pour les images dans `scripts/og/fonts/` (licence OFL) ; fichiers générés au build et ignorés par git : `public/og/*.png`, `public/sitemap.xml`, `public/robots.txt`

**Testing**: Vitest 5 (métadonnées, correspondance routes et pages publiées, JSON-LD, sitemap et robots, `track`) ; build qui échoue sur une métadonnée manquante ; vérifications en production ([quickstart.md](quickstart.md))

**Target Platform**: navigateurs evergreen, robots des moteurs, aperçus de LinkedIn, WhatsApp, X, Slack ; Vercel (statique)

**Project Type**: site web statique (Next.js), un seul projet

**Performance Goals**: Lighthouse mobile SEO 100 et ≥ 90 ailleurs sur 4 pages ; LCP < 2,5 s inchangé (script de mesure asynchrone, après l'hydratation) ; génération des images en quelques secondes au build

**Constraints**:
- dépôt **public** et principe VII : images, JSON-LD et événements ne contiennent que ce que la page publie ; MaxIt confidentiel ;
- offre de mesure gratuite uniquement (FR-017a) ; adresse Vercel conservée (FR-003 prépare un domaine futur) ;
- aucun cookie ni bannière (FR-014) ;
- textes en français, sans tiret long ; adresses inchangées.

**Scale/Scope**:
- 18 pages publiées (accueil, Projets, À propos, 15 fiches) et une 404 ;
- 18 images de partage ;
- 4 événements, 6 valeurs d'origine ;
- environ 8 composants ou pages touchés : `_app`, les 4 pages, `Footer`, `Navbar`, `ProjectCard`, `ProjectLinks`, `Home`.

**Dépendances**:
- **D1** : Zobel crée le compte Umami Cloud et transmet l'identifiant du site (non secret).
- **D2** : Zobel valide les trois textes (descriptions de Projets et d'À propos, résumé de `food-animation`) et la planche des images de partage avant la fusion.
- **D3** : après la mise en ligne, Zobel soumet le sitemap dans la console du moteur de recherche avec son compte.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principe | Vérification | Statut |
|---|---|---|
| I. À jour ou absent | Métadonnées et images calculées depuis le contenu à chaque build : elles suivent toute mise à jour du profil ou des fiches | ✅ |
| II. Specification-first | Spec 003 validée, clarifications du 2026-12-29 reportées | ✅ |
| III. Contenu = donnée (NON-NEGOTIABLE) | Descriptions dans `site.ts` et les fiches, validées par Zod ; une fiche ajoutée reçoit balises, image et place dans le sitemap sans toucher un composant ; une métadonnée invalide fait échouer le build en nommant fichier et champ | ✅ |
| IV. Mobile-first, accessible, rapide | Aucun changement visuel hors 404 et pied de page ; script de mesure asynchrone ; 404 accessible (un `h1`, liens clairs) | ✅ |
| V. Visible et mesurable | C'est l'objet de la spec : titre, description et image propres, sitemap, robots, `Person`, mesure sans cookie des pages vues, provenance, projets, CV, contacts | ✅ |
| VI. Simple d'abord | Site toujours statique : images, sitemap et robots sont des fichiers produits au build ; `next/og` déjà fourni ; une seule dépendance de développement (`tsx`), justifiée ci-dessous | ✅ (justifié) |
| VII. Confidentialité | Pas de téléphone, d'e-mail ni d'adresse précise dans le JSON-LD (test) ; images limitées aux visuels publiés ; événements sans donnée personnelle ; scan des termes confidentiels sur les fichiers générés | ✅ |
| Contraintes | Pages Router conservé (pas de route App Router pour les images) ; Vitest ; Vercel ; aucun secret (l'identifiant Umami est public par nature) | ✅ |

**Re-check post-design** : [research.md](research.md), [data-model.md](data-model.md) et les [contrats](contracts/) n'introduisent pas d'autre écart. Les titres passent des pages à `PageMeta` : le test de la PR #9 est adapté pour vérifier qu'aucune page ne pose son propre `<title>` et que `PageMeta` rend une chaîne unique.

## Project Structure

### Documentation (this feature)

```text
specs/003-seo-analytics/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── public-surface.md
│   └── analytics-events.md
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
scripts/
├── build-meta.tsx              # prebuild : images de partage, sitemap.xml, robots.txt
├── static-image-hooks.mjs      # imports d'images du contenu → { src, width, height }
└── og/
    ├── ShareImage.tsx          # mise en page des images (research R4)
    └── fonts/                  # Atkinson Hyperlegible Next 400/800, Kalam 400 (TTF) + OFL.txt

src/
├── content/
│   ├── site.ts                 # + siteName, pages.*.description, analytics, privacyNote
│   ├── schema.ts               # + schéma des métadonnées de page
│   ├── seo.ts                  # NOUVEAU : getPublishedPages, getPageMeta, JSON-LD, sitemap, robots
│   ├── projects/food-animation/index.ts   # résumé allongé
│   └── __tests__/seo.test.ts   # NOUVEAU
├── components/
│   ├── base/PageMeta.tsx       # NOUVEAU : balises, canonique, og, twitter, JSON-LD, noindex
│   ├── analytics/
│   │   ├── Analytics.tsx       # NOUVEAU : script Umami (next/script)
│   │   └── track.ts            # NOUVEAU : événements typés
│   ├── Footer.tsx              # + privacyNote, track contact
│   ├── Navbar.tsx              # + track contact
│   ├── sections/Home.tsx       # + track CV
│   └── projects/ProjectCard.tsx, ProjectLinks.tsx   # + track projet et lien
├── pages/
│   ├── _app.tsx                # + PageMeta, Analytics
│   ├── index.tsx, about/index.tsx, projects/index.tsx, projects/[id].tsx   # meta dans les props, <Head> retiré
│   └── 404.tsx                 # NOUVEAU
└── __tests__/page-titles.test.ts   # adapté

.gitignore                      # + /public/og/, /public/sitemap.xml, /public/robots.txt
package.json                    # + "prebuild", devDependency tsx
```

**Structure Decision** : un seul projet Next.js, organisation existante conservée. `scripts/` est nouveau : il porte le seul code exécuté hors de Next, au build. `src/components/analytics/` regroupe tout ce qui dépend du service de mesure, pour qu'en changer ne touche que ce dossier.

## Ordre de livraison

1. Base : schéma et module `seo.ts`, textes ajoutés (premier jet), `PageMeta` dans `_app`, pages qui renvoient `meta`, test des titres adapté.
2. US1 (partage) : script de construction et images de partage, polices, planche de validation pour Zobel.
3. US2 (recherche) : sitemap, robots, JSON-LD, page 404.
4. US3 (mesure) : `Analytics`, `track` et ses appels, phrase du pied de page ; branchement de l'identifiant Umami quand Zobel l'a créé.
5. Vérifications : lint, tests, build, scan des termes confidentiels, puis en production : Lighthouse, aperçus, validateur, test de la mesure, soumission du sitemap.

## Complexity Tracking

| Écart | Pourquoi | Alternative plus simple écartée parce que |
|---|---|---|
| Dépendance de développement `tsx` et crochet d'import d'images | Le script de construction doit lire le contenu TypeScript (fiches avec imports d'images) pour produire images, sitemap et robots depuis la même source que les pages | Une route App Router statique introduirait l'App Router, réservé à une spec ; une route API serait une fonction serveur (principe VI) ; dupliquer le contenu dans un JSON casserait le principe III |
| Polices TTF statiques dans le dépôt | Le moteur d'images ne lit ni `woff2` ni polices variables | Télécharger les polices au build rendrait la construction dépendante du réseau |
| Service externe de mesure | Exigé par le principe V ; offre gratuite sans cookie | Auto-héberger Umami exige un serveur et une base (principe VI) |
