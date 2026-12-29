# Contrat : surface publique

## Routes (inchangées, FR-023)

| Route | Contenu après la refonte |
|---|---|
| `/` | hero (nom, titre, accroche, poste actuel, deux actions, croquis animé), projets mis en avant, compétences du quotidien, parcours court, lien vers À propos |
| `/projects` | inchangée dans sa logique (filtres, Labs, adresse `?context=&tech=`), nouvelles cartes |
| `/projects/<id>` | résumé, visuel seulement si capture ou illustration validée, étude de cas, panneau rôle, période, cadre, technologies, liens |
| `/about` | présentation, portrait, expériences détaillées, compétences par domaine, formation, contact et CV |

## Navigation (toutes les pages)

| Élément | Destination | Note |
|---|---|---|
| portrait et nom | `/` | `aria-current="page"` sur l'accueil |
| Projets | `/projects` | |
| À propos | `/about` | |
| Contact | `mailto:` adresse publique du profil | jusqu'à la spec 005 |
| bouton de thème | bascule clair et sombre | `aria-pressed`, intégré à la barre |
| bouton Menu (< 640 px) | ouvre le menu (Popover) | `aria-expanded` géré par le navigateur, Échap ferme, focus rendu |

## Actions du hero

| Libellé | Destination |
|---|---|
| Voir mes projets | `/projects` |
| Télécharger mon CV | `/cv/zobel-nguening-cv.pdf`, téléchargé sous `Zobel-Nguening-CV.pdf` |

## Mouvement

Une seule animation non déclenchée par le visiteur : le tracé du croquis du hero, une fois par chargement de l'accueil. Aucune avec `prefers-reduced-motion: reduce`.
