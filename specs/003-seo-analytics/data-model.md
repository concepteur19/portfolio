# Data Model: Référencement, partage et mesure d'audience

Toutes les données viennent du contenu existant (profil, fiches de projet, compétences, formation) et de quelques textes ajoutés à `src/content/site.ts`. Les règles sont vérifiées par Zod au build ; un manquement fait échouer la construction avec le message habituel : `Contenu invalide dans src/content/<fichier> › <chemin> : <message>`.

## Contenu ajouté à `src/content/site.ts`

| Champ | Type | Règle |
|---|---|---|
| `siteName` | texte | « Zobel Nguening » ; sert à `og:site_name` et aux titres |
| `pages.projects.description` | texte | 50 à 160 caractères ; nouvelle, validée par Zobel |
| `pages.about.description` | texte | 50 à 160 caractères ; remplace la `tagline` trop longue dans les métadonnées |
| `pages.notFound.title` / `.description` | texte | page 404, non indexée |
| `analytics.websiteId` | texte, facultatif | identifiant de site Umami ; absent, aucun script n'est chargé |
| `privacyNote` | texte | « Mesure d'audience anonyme, sans cookie. » (FR-020) |

`siteUrl` reste la seule adresse du site (FR-003).

## Contenu repris

- `src/content/projects/food-animation/index.ts` › `summary` : passer de 39 à au moins 50 caractères (texte validé par Zobel).
- Le résumé des fiches sert de description : la règle de 50 à 160 caractères s'applique donc à `summary` lorsqu'il alimente une page publiée.

## PageMeta (calculé, `src/content/seo.ts`)

Construit pour chaque page publiée et renvoyé dans les props de la page sous la clé `meta`.

| Champ | Type | Règle |
|---|---|---|
| `path` | texte | `/`, `/projects`, `/about`, `/projects/<id>` ; jamais de paramètre |
| `title` | texte | une seule chaîne ; `« <page> · Zobel Nguening »`, accueil : `« Zobel Nguening · <poste> »` |
| `description` | texte | 50 à 160 caractères, unique parmi les pages publiées |
| `canonical` | URL absolue | `new URL(path, siteUrl)` |
| `type` | `website` \| `profile` \| `article` | accueil et Projets : `website` ; À propos : `profile` ; projet : `article` |
| `image.url` | URL absolue | `<siteUrl>/og/<clé>.png` |
| `image.alt` | texte | `« Aperçu : <titre de la page> »` |
| `noindex` | booléen | vrai seulement pour la 404 |
| `jsonLd` | objet ou liste | voir ci-dessous ; absent pour Projets et la 404 |

**Clé d'image** : `home`, `projects`, `about`, `projects-<id>`.

**Pages publiées** : accueil, Projets, À propos, et une page par fiche de projet. La 404 a des métadonnées mais n'est ni publiée dans le sitemap ni dotée d'une image propre (elle reprend celle de l'accueil).

## ShareImage (calculé, script de construction)

| Champ | Type | Règle |
|---|---|---|
| `key` | texte | clé d'image ci-dessus ; nom du fichier `public/og/<key>.png` |
| `title` | texte | titre court de la page (nom du projet, « Projets », « À propos », ou le nom de Zobel pour l'accueil) |
| `subtitle` | texte | description ou accroche, 2 lignes au plus |
| `byline` | texte | « Zobel Nguening · <poste> » |
| `visual` | `sketch` \| `capture` \| `hero` \| `none` | visuel principal du projet selon la priorité de la spec 004 ; `hero` pour l'accueil |
| `visualFile` | chemin | fichier du croquis ou de la capture ; jamais de logo ni d'initiales |

Un projet confidentiel n'utilise que ce que sa page publie : capture marquée `approved`, ou croquis validé.

## Person (JSON-LD, accueil et À propos)

| Propriété schema.org | Source |
|---|---|
| `@id` | `<siteUrl>/#person` |
| `name` | `profile.fullName` (« Zobel Ulrich Nguening Tchomgui ») |
| `alternateName` | `displayName` |
| `jobTitle` | `profile.title` |
| `address` | `PostalAddress` : `addressLocality` et `addressCountry` tirés de `profile.location` |
| `image` | URL absolue du portrait |
| `url` | `siteUrl` |
| `sameAs` | `profile.socials` sauf l'e-mail |
| `knowsAbout` | compétences du quotidien |
| `alumniOf` | établissements de la formation publiée |

Interdits, vérifiés par test : `telephone`, `email`, `streetAddress`, `postalCode`, `birthDate`, tout identifiant de document.

## CreativeWork (JSON-LD, page projet)

| Propriété | Source |
|---|---|
| `name` | `title` de la fiche |
| `description` | `summary` |
| `temporalCoverage` | période de la fiche |
| `keywords` | technologies |
| `author` | `{ "@id": "<siteUrl>/#person" }` |
| `image` | URL de l'image de partage du projet |
| `url` | adresse canonique de la page |

Un projet confidentiel n'a ni `sameAs` ni lien externe.

## AnalyticsEvent

Voir [contracts/analytics-events.md](contracts/analytics-events.md). Nom de 50 caractères au plus ; une à deux propriétés, toutes non personnelles.
