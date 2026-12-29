# Contrat : déclarer l'illustration d'un projet

Complète [projects-content.md](../../002-project-showcase/contracts/projects-content.md) de la spec 002.

## Déclarer un croquis

1. Déposer le fichier dans le dossier de la fiche : `src/content/projects/<id>/sketch.svg`.
2. L'importer dans la fiche et l'ajouter au champ `illustration` :

```ts
import sketch from "./sketch.svg";

export default {
  // ...champs de la spec 002
  illustration: {
    image: sketch,
    alt: "Croquis : une liste d'expériences, un panier de séjour, puis un message WhatsApp",
    annotation: "le panier part sur WhatsApp",
    approved: true, // seulement après validation par Zobel
  },
} satisfies ProjectInput;
```

Aucun composant ne change.

## Règles du fichier SVG

- Tracés seulement (`path`, `line`, `polyline`, `rect`, `circle`, `ellipse`), `fill="none"` et `stroke` quelconque : la couleur affichée vient du thème (masque CSS, research R3).
- Interdits : `<text>`, `<image>`, `<foreignObject>`, `font-family`, script. Un test les refuse.
- `viewBox` au format 4:3, par exemple `0 0 400 300`.
- Projet confidentiel : aucun logo, nom d'offre, chiffre ni élément d'interface réel (FR-009).

## Erreurs au build

| Cas | Message |
|---|---|
| fichier absent | erreur d'import qui nomme le fichier |
| `alt` vide | `Contenu invalide dans src/content/projects/<id>/index.ts › illustration.alt : valeur vide` |
| `annotation` trop longue | `… › illustration.annotation : 60 caractères au maximum` |

## Fonction de lecture

`getProjects()` résout `cover` selon la priorité du [data-model.md](../data-model.md) et expose `hasVisual`. Une illustration sans `approved` n'apparaît pas dans la vue.
