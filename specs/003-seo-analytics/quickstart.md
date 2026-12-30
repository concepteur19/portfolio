# Quickstart: vérifier le référencement, le partage et la mesure

Guide de validation de bout en bout. Détails des formats : [contracts/public-surface.md](contracts/public-surface.md) et [contracts/analytics-events.md](contracts/analytics-events.md).

## 1. Prérequis

- Node 22, `npm ci`.
- Pour la mesure : un compte Umami Cloud (offre Hobby) créé par Zobel, un site déclaré pour `portfolio-phi-one-99.vercel.app`, et son identifiant reporté dans `src/content/site.ts` › `analytics.websiteId`. Vérifier à la création les conditions de l'offre (quota mensuel, nombre de sites, conservation) et les noter dans `research.md` R1.

## 2. Vérifications locales

```bash
npm run lint && npx tsc --noEmit && npm test
npm run build          # lance d'abord le script de construction (prebuild)
```

Attendu :

- `public/og/` contient `home.png`, `projects.png`, `about.png` et un `projects-<id>.png` par fiche ; chaque fichier fait 1200 × 630 px.
- `public/sitemap.xml` liste exactement les pages publiées.
- `public/robots.txt` interdit tout (build local, `VERCEL_ENV` absent).
- `.next/server/pages/*.html` : une seule balise de chaque type (contrat), canonique sans paramètre, JSON-LD présent sur l'accueil, À propos et chaque projet, `noindex` sur la 404.
- Aucun terme confidentiel dans `public/og/`, le sitemap, le JSON-LD ni les noms d'événements (`grep -iwFf` avec la liste locale).

Garde-fous à éprouver puis annuler :

- vider la description de la page Projets → le build échoue en nommant `src/content/site.ts › pages.projects.description` ;
- donner la même description à deux pages → échec qui nomme les deux pages ;
- ajouter un `telephone` au JSON-LD de la personne → le test échoue.

## 3. Planche des images (validation par Zobel)

Composer une planche de toutes les images de `public/og/` et la montrer à Zobel avant publication. Points à regarder : titres longs sur 2 lignes sans coupure de mot, croquis lisibles à petite taille, captures sans donnée réelle, MaxIt sans élément interne, projet sans visuel sans initiales.

## 4. Après le déploiement en production

1. `curl -s https://portfolio-phi-one-99.vercel.app/robots.txt` : version production avec la ligne `Sitemap:`.
2. `curl -s https://portfolio-phi-one-99.vercel.app/sitemap.xml` : chaque adresse répond 200.
3. `curl -sI <adresse de prévisualisation>` : `x-robots-tag: noindex`.
4. Inspecteur de publication LinkedIn et aperçu WhatsApp : accueil, Projets, À propos, un projet avec capture, Kibreeze (croquis), MaxIt. Aperçu complet attendu (SC-003).
5. Validateur schema.org et test des résultats enrichis : accueil, À propos, deux projets ; aucune erreur (SC-004).
6. Lighthouse mobile : accueil, Projets, Kibreeze, À propos ; SEO 100, les autres catégories ≥ 90, LCP < 2,5 s (SC-002).
7. Soumettre le sitemap dans la console du moteur de recherche (compte de Zobel) ; noter la date pour SC-007.

## 5. Mesure d'audience (US3, SC-006)

1. Dans son navigateur habituel, Zobel s'exclut : console, `localStorage.setItem('umami.disabled', 1)`.
2. Dans une fenêtre privée, ouvrir `https://portfolio-phi-one-99.vercel.app/?utm_source=test&utm_campaign=quickstart`.
3. Ouvrir un projet depuis l'accueil, revenir, ouvrir la page Projets, ouvrir un lien de projet, télécharger le CV, cliquer sur Contact puis sur GitHub dans le pied de page.
4. Outils de développement : aucun cookie, aucune entrée de stockage local ou de session posée par le site.
5. Tableau de bord Umami : pages vues avec la campagne `quickstart`, et les événements `projet-ouvert`, `lien-projet`, `cv-telecharge`, `contact` avec leurs propriétés.
6. Bloquer `cloud.umami.is` (bloqueur ou outils de développement) et refaire l'étape 3 : tout fonctionne, aucune erreur dans la console.
7. Le pied de page affiche « Mesure d'audience anonyme, sans cookie. »
