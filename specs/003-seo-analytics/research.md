# Research: Référencement, partage et mesure d'audience

Recherches du 2026-12-29 et du 2026-12-30. Les offres des services changent souvent : les conditions citées ici seront revérifiées par Zobel à la création du compte (tâche dédiée).

## R1. Service de mesure d'audience (FR-014 à FR-019, FR-017a)

- **Decision** : Umami Cloud, offre Hobby (gratuite).
- **Rationale** :
  - Gratuite, sans cookie : « Umami's web tracker does not use cookies » (FAQ officielle). Données conservées 6 mois sur Hobby (FAQ Cloud officielle).
  - Compte les événements nommés avec propriétés (`umami.track(nom, données)`), noms limités à 50 caractères. C'est la condition de FR-017a.
  - Suit seul les navigations internes d'une application monopage (« Umami automatically tracks page navigations in SPAs »), ce qui couvre les changements de page de Next sans code.
  - Attributs utiles : `data-domains` (ne compte que sur le domaine de production, donc ni les prévisualisations ni le local, FR-018), `data-exclude-hash`, `data-do-not-track` (respecte le réglage « Ne pas me pister » du navigateur).
  - Exclusion de Zobel : `localStorage.setItem('umami.disabled', 1)` dans son navigateur, une fois par appareil (doc officielle « Exclude my own visits »).
  - Les paramètres de campagne (`utm_*`) sont lus dans l'adresse et regroupés dans le tableau de bord.
- **Quota** : plusieurs sources tierces concordantes donnent 100 000 événements par mois pour un site ; la page tarifs officielle n'a pas pu être lue. La FAQ officielle précise que chaque page vue, chaque événement et chaque propriété d'événement compte pour un événement. Avec une à deux propriétés par événement, une visite type (3 pages vues, 1 clic) coûte environ 6 événements : le quota couvre plus de 15 000 visites par mois, très au-dessus du trafic d'un portfolio.
- **Alternatives considered** :
  - *Vercel Web Analytics* : gratuit sur Hobby (50 000 événements par mois), mais « Custom Events are available on Enterprise and Pro plans » (doc Vercel). Sans événements, ni CV ni contacts ne seraient suivis : contraire à FR-017a.
  - *GoatCounter* : gratuit « for reasonable public usage », sans cookie ; mais ses événements ne portent qu'un nom (pas de propriétés) et le suivi des changements de page est manuel. Possible en repli, moins adapté.
  - *Cloudflare Web Analytics* : gratuit, sans événements personnalisés. Écarté.
  - *Plausible, Fathom, Pirsch* : payants. Écartés par la décision du 2026-12-29.
  - *Umami auto-hébergé* : exige un serveur et une base. Contraire au principe VI.

## R2. Envoi des événements (FR-016, FR-019)

- **Decision** : une petite fonction `track(nom, propriétés)` appelle `window.umami?.track(...)` dans les gestionnaires de clic, sans jamais bloquer ni retarder la navigation. Les noms et propriétés autorisés sont typés dans un seul module.
- **Rationale** :
  - Tous les clics suivis laissent la page ouverte : liens internes en navigation monopage, liens externes en nouvel onglet, `mailto:`, téléchargement du CV avec l'attribut `download`. L'envoi a donc le temps de partir.
  - Les attributs `data-umami-event` sont écartés pour les liens internes : d'après la documentation, le traceur empêche alors la navigation par défaut pour envoyer l'événement d'abord, ce qui casserait la navigation de Next.
  - Si le script est bloqué, `window.umami` est absent et la fonction ne fait rien (FR-019).
- **Événements** (noms en français, lisibles dans le tableau de bord) : voir [contracts/analytics-events.md](contracts/analytics-events.md). Une à deux propriétés par événement pour ménager le quota.

## R3. Chargement du script de mesure (FR-014, FR-018, principe IV)

- **Decision** : `next/script` dans `_app`, stratégie `afterInteractive`, source `https://cloud.umami.is/script.js`, avec `data-website-id`, `data-domains` (nom d'hôte tiré de `siteUrl`), `data-exclude-hash="true"`, `data-do-not-track="true"`. Le script n'est rendu que si l'identifiant du site est déclaré dans le contenu.
- **Rationale** : le script est petit, asynchrone et chargé après l'hydratation, donc sans effet sur le LCP. L'identifiant de site Umami n'est pas un secret (il figure dans le HTML de tout site qui l'utilise) : il vit dans `src/content/site.ts`, pas dans une variable d'environnement.

## R4. Images de partage (FR-005 à FR-007)

- **Decision** : un script de construction `scripts/build-meta.tsx`, lancé par `prebuild`, génère une image PNG de 1200 × 630 px par page publiée dans `public/og/`, avec `ImageResponse` de `next/og`, déjà fourni par Next (Satori et Resvg inclus). Le script lit le contenu typé grâce à `tsx` et à un petit crochet de chargement qui transforme les imports d'images (`.png`, `.svg`) en `{ src: chemin, width, height }`, comme le fait déjà `vitest.config`.
- **Rationale** :
  - Site statique : les images sont des fichiers produits une fois, servis par le CDN, sans fonction serveur (principe VI).
  - Une seule source de vérité : le script lit les mêmes fiches et le même profil que les pages.
  - `next/og` évite d'ajouter Satori et Resvg : seule la dépendance de développement `tsx` s'ajoute.
  - Les fichiers générés (`public/og/`, `public/sitemap.xml`, `public/robots.txt`) sont ignorés par git.
- **Essai du 2026-12-30** : `ImageResponse` importé depuis `next/og.js` (chemin explicite exigé hors de Next) produit bien un PNG de 1200 × 630 px (environ 23 Ko) dans un script Node 22, sans dépendance ajoutée.
- **Mise en page** (identité « Carnet d'ingénieur », thème clair, lisible dans les fils) :

  ```text
  ┌───────────────────────────────────────────────────────────────┐
  │   │                                                           │
  │   │  Kibreeze                          ┌──────────────────┐   │
  │   │  (Atkinson 800, 64 px, graphite)   │  croquis ou      │   │
  │   │                                    │  capture, cadre  │   │
  │   │  Résumé du projet sur 2 lignes     │  ligné           │   │
  │   │  (Atkinson 400, 28 px, crayon)     └──────────────────┘   │
  │   │                                                           │
  │   │  Zobel Nguening · Ingénieur Logiciel Fullstack            │
  └───────────────────────────────────────────────────────────────┘
     ↑ trait de marge rouge, lignes de cahier très claires
  ```

  - Accueil : nom, titre de poste, accroche, croquis du hero en pleine largeur sous le texte.
  - Projets et À propos : titre de la page, une phrase, nom et poste ; pas de visuel.
  - Projet sans visuel : nom et résumé seuls, colonne de texte élargie.
  - Croquis : le SVG de la fiche, trait recoloré à l'encre (#1F3F99). Capture : PNG intégré en `object-fit: cover` dans le cadre.
  - Titres longs : retour à la ligne sur 2 lignes au plus, coupure aux espaces, réduction à 52 px au-delà de 28 caractères.
- **Polices** : Satori ne lit ni le `woff2` ni les polices variables. Le dépôt reçoit des instances statiques TTF d'Atkinson Hyperlegible Next (400 et 800, instanciées avec fontTools depuis la police variable de Google Fonts) et de Kalam (400), avec leur licence OFL, dans `scripts/og/fonts/`.
- **Validation** : une planche des images générées est montrée à Zobel avant publication, comme pour les croquis de la spec 004.
- **Alternatives considered** :
  - *Route `app/og/[id]/route.tsx` en `force-static`* : génère aussi au build, mais introduit l'App Router, réservé à une spec dédiée par la constitution.
  - *Route API des Pages* : fonction serveur appelée à chaque aperçu. Contraire au principe VI.
  - *Satori et `@resvg/resvg-js` en direct* : deux dépendances de plus pour ce que `next/og` fait déjà.
  - *Images dessinées à la main* : ne suivent pas l'ajout d'un projet (principe III).

## R5. Métadonnées de page (FR-001 à FR-004, FR-021)

- **Decision** : un module de contenu `src/content/seo.ts` construit les métadonnées de chaque page publiée (titre, description, adresse canonique, image, type, données structurées) et la liste des pages publiées. Chaque page les renvoie dans ses props (`meta`) ; `_app` les rend avec un seul composant `PageMeta`. Zod valide au build : description de 50 à 160 caractères, unique entre les pages.
- **Rationale** :
  - Une seule liste de pages alimente les balises, le sitemap et les images : une page ne peut pas avoir l'un sans l'autre.
  - Les titres quittent les pages pour `PageMeta`, qui rend toujours une chaîne unique (règle de la PR #9).
  - Les composants n'importent pas Zod : la validation se fait dans `getStaticProps`, comme pour le reste du contenu.
- **Textes à ajouter ou reprendre** (premier jet, validé par Zobel) :
  - description de la page Projets (nouvelle) ;
  - description de la page À propos : la `tagline` fait près de 300 caractères, il faut une phrase dédiée de 160 au plus ;
  - résumé du projet `food-animation` : 39 caractères, sous le minimum de 50.
  - L'accueil reprend l'accroche (104 caractères).
- **Balises** : `title`, `meta description`, `link canonical`, `og:type`, `og:site_name`, `og:locale` (`fr_FR`), `og:title`, `og:description`, `og:url`, `og:image` avec `width`, `height`, `type` et `alt`, `twitter:card` (`summary_large_image`), `twitter:creator` (compte X public de Zobel).

## R6. Sitemap, robots et non-indexation (FR-008 à FR-010)

- **Decision** :
  - `public/sitemap.xml` produit par le script de construction à partir de la liste des pages publiées (adresses canoniques seules, sans `lastmod` faute de date fiable).
  - `public/robots.txt` produit selon `VERCEL_ENV` : en production, tout autoriser sauf `/api/`, avec la ligne `Sitemap:` ; ailleurs, tout interdire.
  - Prévisualisations : Vercel ajoute déjà `X-Robots-Tag: noindex` à tout déploiement de prévisualisation et aux anciennes productions (base de connaissances Vercel). Rien à ajouter.
  - Page 404 propre au site (`src/pages/404.tsx`) avec `<meta name="robots" content="noindex">`, titre et lien vers l'accueil et les projets.
- **Rationale** : aucune dépendance (`next-sitemap` écarté) ; la même liste que les balises garantit SC-005.

## R7. Données structurées (FR-011 à FR-013)

- **Decision** : JSON-LD tiré du contenu, rendu par `PageMeta` dans un `<script type="application/ld+json">` (caractères `<` échappés).
  - Accueil : `WebSite` (nom, adresse, langue) et `Person`.
  - À propos : `ProfilePage` dont l'entité principale est la `Person`.
  - `Person` (identifiant `<siteUrl>/#person`) : `name` (nom complet), `alternateName` (Zobel Nguening), `jobTitle`, `address` réduite à `addressLocality` (Douala) et `addressCountry` (CM), `image` (portrait), `url`, `sameAs` (GitHub, LinkedIn, X), `knowsAbout` (compétences du quotidien), `alumniOf` (formation publiée). Ni `telephone`, ni `email`, ni `streetAddress`.
  - Page projet : `CreativeWork` (nom, description, période en `temporalCoverage`, technologies en `keywords`, `author` vers la `Person`, `image` vers l'image de partage, `url` canonique). Un projet confidentiel n'ajoute aucun lien externe.
- **Rationale** : `ProfilePage` et `Person` sont les types reconnus pour une page de profil ; `CreativeWork` décrit un projet sans exiger les champs commerciaux de `SoftwareApplication`.
- **Vérification** : validateur schema.org et test des résultats enrichis sur la production (quickstart) ; tests unitaires sur l'absence des champs interdits.

## R8. Mention dans le pied de page (FR-020)

- **Decision** : une phrase dans le pied de page, tirée de `site.ts` : « Mesure d'audience anonyme, sans cookie. »

## R9. Tests et vérifications

- Vitest :
  - métadonnées : chaque page publiée a titre, description de 50 à 160 caractères unique, canonique absolue sans paramètre, image ;
  - correspondance entre les routes de `src/pages` et la liste des pages publiées (aucune page oubliée) ;
  - JSON-LD : champs requis présents, champs interdits absents, aucun terme confidentiel ;
  - sitemap et `robots.txt` : fonctions pures testées en production et hors production ;
  - `track` : sans effet si le script est absent ; noms d'événements de 50 caractères au plus.
- Build : le script échoue avec un message qui nomme la page et le champ si une métadonnée manque (FR-021).
- Production : Lighthouse (4 pages), inspecteur LinkedIn, aperçu WhatsApp, validateur schema.org, test de bout en bout de la mesure (quickstart).
