# Data Model: Refonte UI/UX « Carnet d'ingénieur »

Ce modèle complète celui de la spec 002 ([data-model.md](../002-project-showcase/data-model.md)). Seuls les ajouts et les changements figurent ici.

## Illustration (nouveau, dans `Project`)

Champ facultatif `illustration` d'une fiche de projet.

| Champ | Type | Règle |
|---|---|---|
| `image` | import statique d'un `.svg` | obligatoire ; fichier dans le dossier de la fiche ; un fichier absent fait échouer le build sur l'import |
| `alt` | texte, 1 à 200 caractères | obligatoire ; décrit ce que montre le croquis (FR-005, FR-010) |
| `annotation` | texte, 1 à 60 caractères | facultatif ; affiché en écriture manuscrite près du croquis, présent aussi en texte accessible (FR-020) |
| `approved` | `true` | facultatif ; sans lui, l'illustration est ignorée à l'affichage (FR-025, research R4) |

Règles supplémentaires :

- Projet confidentiel : l'illustration est permise (elle est générique par construction, FR-009), mais doit être `approved: true` pour s'afficher, comme toute illustration.
- Le fichier SVG ne contient que des tracés : pas de texte, de police, d'image intégrée ni de couleur imposée. Un test le vérifie (absence de `<text`, `<image`, `<foreignObject`, `font-family`).

## Featured (changé, dans `Project`)

| Champ | Type | Règle |
|---|---|---|
| `featured.note` | texte, 1 à 60 caractères | facultatif ; annotation manuscrite dans la marge de l'accueil, à côté du projet mis en avant ; un fait, pas un slogan ; **une seule** sur l'ensemble des fiches (FR-020) |

`ProjectView.featuredNote` l'expose. Sur l'accueil et dans les listes, l'annotation d'un croquis n'est pas affichée (elle reste sur la page du projet), pour garder une seule annotation par écran.

## ProjectCover (changé, dans `ProjectView`)

Le visuel principal est résolu par le chargeur dans cet ordre (FR-006) :

1. `capture` : l'image désignée par `coverIndex`, sinon la première capture ;
2. `illustration` : l'illustration, si elle est `approved` ;
3. `logo` : le logo du projet ;
4. `placeholder` : le visuel de repli sobre (titre du projet sur fond réglé). Il remplace le cas `initials` de la spec 002, qui disparaît.

```text
type ProjectCover =
  | { kind: "image"; image; alt }                   // capture
  | { kind: "illustration"; image; alt; annotation? }
  | { kind: "logo"; image; alt }
  | { kind: "placeholder" }                          // titre et cadre lus dans la vue
```

`ProjectView.hasVisual` vaut `true` pour `image` et `illustration`. La page projet n'affiche de grand visuel que dans ce cas (FR-008).

## Profile (changé)

| Champ | Type | Règle |
|---|---|---|
| `pitch` | texte, 1 à 140 caractères | nouveau, obligatoire ; la phrase du hero qui dit ce que Zobel construit (FR-001) |
| `tagline` | texte | conservé pour la page À propos et les métadonnées ; retiré du hero |

## SkillGroup (changé)

| Champ | Type | Règle |
|---|---|---|
| `everyday` | liste de textes | nouveau, facultatif par groupe ; chaque entrée doit figurer dans `items` du même groupe |

Règle globale : le total des entrées `everyday` de tous les groupes est compris entre 6 et 12 (FR-004). Les compétences du quotidien s'affichent sur l'accueil dans l'ordre des groupes.

## Tokens de design (nouveau, `src/styles/globals.css`)

Tokens nommés d'après le cahier (research R1). Ils sont déclarés dans le `@theme` de Tailwind pour les deux thèmes ; la classe `dark` remplace les valeurs.

| Token | Rôle |
|---|---|
| `--color-paper` | fond |
| `--color-graphite` | texte |
| `--color-pencil` | texte secondaire |
| `--color-ink` | accent, croquis, liens, actions, contour de focus |
| `--color-rule` | lignes du cahier, bordures |
| `--color-margin` | trait de marge, décoratif seulement |
| `--color-context-<id>-bg` / `-fg` | pastilles des six cadres |
| `--font-sans`, `--font-hand` | Atkinson Hyperlegible Next, Kalam |

Les couleurs de contexte quittent `schema.ts` (où elles étaient des codes hexadécimaux uniques) pour devenir des tokens. La vue expose l'identifiant du cadre, et le composant applique les classes correspondantes.

## Transitions d'état d'une illustration

```text
proposée (fichier + alt, sans approved) ──Zobel valide──▶ publiée (approved: true)
        │                                                     │
        └──Zobel refuse──▶ supprimée          Zobel fournit son dessin ──▶ fichier remplacé, approved conservé ou retiré
```
