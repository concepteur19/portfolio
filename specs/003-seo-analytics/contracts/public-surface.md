# Contrat : surface publique lue par les moteurs et les réseaux

Ce que le site publie pour les robots, les moteurs de recherche et les aperçus de liens. Toute valeur absolue part de `siteUrl` (`src/content/site.ts`). Règles des champs : [../data-model.md](../data-model.md).

## Balises de chaque page publiée

```html
<title>{meta.title}</title>
<meta name="description" content="{meta.description}">
<link rel="canonical" href="{meta.canonical}">
<meta property="og:type" content="{meta.type}">
<meta property="og:site_name" content="Zobel Nguening">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="{meta.title}">
<meta property="og:description" content="{meta.description}">
<meta property="og:url" content="{meta.canonical}">
<meta property="og:image" content="{meta.image.url}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:type" content="image/png">
<meta property="og:image:alt" content="{meta.image.alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@nguening">
<script type="application/ld+json">{meta.jsonLd}</script>   <!-- si défini -->
```

- Une seule occurrence de chaque balise par page.
- La 404 ajoute `<meta name="robots" content="noindex">` et n'a ni canonique ni JSON-LD.
- `/projects?tech=…` et `/projects?cadre=…` gardent la canonique `/projects`.

## Images de partage

| Adresse | Page |
|---|---|
| `/og/home.png` | accueil |
| `/og/projects.png` | Projets |
| `/og/about.png` | À propos |
| `/og/projects-<id>.png` | chaque fiche de projet |

PNG, 1200 × 630 px, produits au build. Aucun texte ni visuel qui ne figure déjà sur la page correspondante.

## `/sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>{siteUrl}/</loc></url>
  <url><loc>{siteUrl}/projects</loc></url>
  <url><loc>{siteUrl}/about</loc></url>
  <url><loc>{siteUrl}/projects/{id}</loc></url>   <!-- une par fiche -->
</urlset>
```

Exactement les pages publiées : ni 404, ni `/api/*`, ni adresse filtrée.

## `/robots.txt`

Production (`VERCEL_ENV=production`) :

```text
User-agent: *
Allow: /
Disallow: /api/

Sitemap: {siteUrl}/sitemap.xml
```

Tout autre environnement :

```text
User-agent: *
Disallow: /
```

Les prévisualisations Vercel reçoivent en plus l'en-tête `X-Robots-Tag: noindex` posé par Vercel.

## Adresses stables (FR-024)

`/`, `/projects`, `/projects/<id>`, `/about`, `/cv/zobel-nguening-cv.pdf` restent valides.
