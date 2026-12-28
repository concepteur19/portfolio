# Implementation Plan: Refonte UI/UX « Carnet d'ingénieur »

**Branch**: `004-ui-ux-refresh` | **Date**: 2026-12-28 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/004-ui-ux-refresh/spec.md`

## Summary

Donner au portfolio l'allure d'un cahier d'ingénieur : papier froid, encre bleue de stylo à bille, marge rouge qui porte les métadonnées, croquis au trait à la place des initiales.

Approche technique :

- des **tokens de design** (couleurs des deux thèmes, couleurs de contexte, polices, échelle) dans le `@theme` de Tailwind, à la place des couleurs `slate` et des utilitaires Barlow ;
- deux polices chargées par `next/font/google` et servies par le site : Atkinson Hyperlegible Next pour tout le texte, Kalam pour les annotations ;
- un champ `illustration` dans les fiches de projet : un SVG au trait affiché en **masque CSS** sur la couleur d'encre, donc lisible dans les deux thèmes sans composant par projet, et publié seulement une fois `approved` ;
- un visuel de repli sobre (titre sur fond réglé) qui remplace les initiales ;
- un **accueil réordonné** : hero avec accroche, deux actions et un croquis tracé une fois ; projets mis en avant ; compétences du quotidien ; parcours court. Le détail part sur À propos ;
- une **navigation** avec Contact, un menu mobile en API Popover native et le bouton de thème intégré ;
- une **page projet** en deux colonnes avec un panneau rôle, période, cadre, technologies et liens.

## Technical Context

**Language/Version**: TypeScript 5 (strict), Node 22 LTS

**Primary Dependencies**: Next.js 16.4.6 (Pages Router, `next/font/google`), React 18.3, Tailwind CSS 4.3, Zod 4, react-icons 5. **Aucune nouvelle dépendance** : polices par `next/font`, menu par l'API Popover, croquis par masque CSS (research R2, R3, R7).

**Storage**: fichiers du dépôt ; les croquis vivent dans le dossier de chaque fiche (`src/content/projects/<id>/sketch.svg`)

**Testing**: Vitest 5 (schéma de l'illustration, priorité du visuel, compétences du quotidien, contrastes des tokens, contenu des SVG, projets mis en avant avec un visuel) ; parcours manuels et Lighthouse ([quickstart.md](quickstart.md))

**Target Platform**: navigateurs evergreen, 360 px d'abord ; Vercel (statique). L'API Popover est disponible dans tous les navigateurs evergreen depuis 2024.

**Project Type**: site web statique (Next.js), un seul projet

**Performance Goals**: Lighthouse mobile ≥ 90 sur 4 pages ; LCP < 2,5 s (le LCP de l'accueil devient le texte du hero, plus le portrait) ; CLS < 0,1 grâce au remplacement métrique des polices ; une seule animation, en CSS

**Constraints**:
- dépôt **public** : les croquis ne contiennent rien de confidentiel ; MaxIt reçoit un écran générique (FR-009) ;
- croquis publiés seulement après validation de Zobel (FR-025) ;
- adresses des pages inchangées (FR-023) ;
- textes en français, sans tiret long.

**Scale/Scope**:
- 4 pages (`/`, `/projects`, `/projects/[id]`, `/about`), la barre de navigation et le pied de page ;
- environ 10 composants touchés ou créés ;
- 1 croquis de hero, et 6 à 9 croquis de projets : Kibreeze, Connecteur360 et MaxIt d'abord (mis en avant), puis Koli, QR Code WhatsApp, Passeport de mariage, Kahak Residency et Click School.

**Dépendances**:
- **D1** : validation des croquis et de l'accroche par Zobel, avant la fusion ;
- **D2** : PR #4 et #5 (spec 002) fusionnées, car cette branche s'appuie sur leurs fiches.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principe | Vérification | Statut |
|---|---|---|
| I. À jour ou absent | Le contenu ne change pas ; aucune information ne disparaît (SC-007) ; Contact pointe vers une adresse qui fonctionne | ✅ |
| II. Specification-first | Spec 004 validée (checklist complète, FR-025 tranché le 2026-12-28) | ✅ |
| III. Contenu = donnée (NON-NEGOTIABLE) | Croquis déclarés dans la fiche, validés par Zod ; accroche et compétences du quotidien dans le contenu du profil et des compétences. Seul le croquis du hero vit dans un composant : il appartient au site, pas à un projet | ✅ |
| IV. Mobile-first, accessible, rapide | 360 px d'abord ; menu Popover (Échap, focus rendu, sans script) ; contrastes mesurés (research R1) ; une seule animation, coupée en mouvement réduit ; polices `woff2` sans décalage ; plus de portrait en LCP | ✅ |
| V. Visible et mesurable | Titres et descriptions conservés ; la mesure d'audience reste en spec 003 | ✅ (inchangé) |
| VI. Simple d'abord | Aucune dépendance ; masque CSS plutôt que SVGR ; Popover plutôt qu'une bibliothèque de menu | ✅ |
| VII. Confidentialité | Croquis sans texte ni élément réel (test sur le contenu des SVG) ; MaxIt générique ; aucun nouveau texte ne cite d'outil interne | ✅ |
| Contraintes | Next 16 Pages Router, TS strict, Tailwind 4, Vitest, Vercel | ✅ |

**Re-check post-design** : aucun écart introduit par [research.md](research.md), [data-model.md](data-model.md) et les [contrats](contracts/). Le passage des couleurs de contexte de `schema.ts` aux tokens CSS garde le contrat de la spec 002 (un identifiant de cadre par projet) et retire du code de présentation du schéma.

## Project Structure

### Documentation (this feature)

```text
specs/004-ui-ux-refresh/
├── spec.md
├── plan.md              # ce fichier
├── research.md          # R1 à R9 : direction, tokens, polices, croquis, validation, animation, mise en page, menu, contenu, tests
├── data-model.md        # Illustration, ProjectCover, Profile.pitch, SkillGroup.everyday, tokens
├── quickstart.md
├── contracts/
│   ├── illustration-content.md   # déclarer un croquis, règles du SVG, erreurs
│   └── public-surface.md         # routes, navigation, actions, mouvement
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── styles/globals.css              # tokens @theme (deux thèmes), fond réglé, masque des croquis, tracé du hero ; Barlow retiré
├── pages/
│   ├── _app.tsx                    # next/font (Atkinson Hyperlegible Next, Kalam) sur <html>, mise en page à colonne de marge
│   ├── index.tsx                   # accueil réordonné
│   ├── about/index.tsx             # présentation, portrait, expériences, compétences, formation, contact
│   └── projects/[id].tsx           # deux colonnes et panneau
├── components/
│   ├── Navbar.tsx                  # nom, liens, Contact, menu Popover, thème intégré
│   ├── Footer.tsx                  # allégé, tokens
│   ├── base/Margin.tsx             # nouveau : rangée « marge + contenu » (la marge passe au-dessus sous 1024 px)
│   ├── base/Annotation.tsx         # nouveau : texte manuscrit accessible
│   ├── sections/Home.tsx           # hero, projets, compétences du quotidien, parcours court
│   ├── sections/HeroSketch.tsx     # nouveau : croquis SVG inline et son tracé
│   ├── sections/Experience.tsx     # nouveau : liste détaillée des expériences, sortie de Home pour À propos
│   └── projects/
│       ├── ProjectCover.tsx        # capture, illustration (masque), logo, repli réglé
│       ├── ProjectCard.tsx         # nouvelle hiérarchie, technologies en texte
│       └── ProjectFacts.tsx        # nouveau : panneau de la page projet
├── content/
│   ├── profile.ts                  # + pitch
│   ├── skills.ts                   # + everyday
│   ├── schema.ts                   # pitch, everyday (6 à 12)
│   └── projects/
│       ├── schema.ts               # + illustration ; couleurs de contexte retirées
│       ├── load.ts                 # priorité du visuel, hasVisual, illustration approved
│       └── <id>/sketch.svg         # croquis proposés
└── assets/fonts/                   # supprimé (Barlow)
```

**Structure Decision** : un seul projet Next.js, organisation existante conservée. Les nouveaux composants sont créés seulement là où une mise en page se répète (`Margin`) ou porte une règle d'accessibilité (`Annotation`, `ProjectFacts`).

## Ordre de livraison

1. Tokens, polices et mise en page à marge (base de tout le reste).
2. US2 : illustration dans le schéma et le chargeur, visuel de repli, croquis des 3 projets mis en avant, planche de validation pour Zobel.
3. US1 : accueil réordonné, hero et son croquis, actions.
4. US3 : navigation et menu mobile.
5. US5 : page À propos complète.
6. US4 : annotations, relecture de l'identité, contrastes, mouvement réduit.
7. Croquis des autres projets, relecture `web-design-guidelines`, Lighthouse, validation de Zobel.

## Complexity Tracking

Aucune violation de la constitution à justifier.
