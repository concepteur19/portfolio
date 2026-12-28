# Quickstart : vérifier la refonte

## 1. Vérifications automatiques

```bash
npm run lint && npx tsc --noEmit && npm test && npm run build
```

Attendu : tout passe, y compris les tests de visuel principal, d'illustration, de compétences du quotidien et de contrastes.

## 2. Garde-fous du build

| Action | Résultat attendu |
|---|---|
| Vider le `alt` d'une illustration | échec qui nomme la fiche et `illustration.alt` |
| Ajouter un `<text>` dans un `sketch.svg` | le test des fichiers SVG échoue en nommant le fichier |
| Retirer `approved` du croquis d'un projet mis en avant | le test « projets mis en avant avec un visuel » échoue |
| Mettre 13 compétences du quotidien | échec qui nomme `skills.ts` |

Annuler chaque modification après le test.

## 3. Parcours manuels (`npm run build && npm start`, puis aperçu Vercel)

1. **10 secondes (SC-001)** : montrer l'accueil à 5 personnes, sur mobile puis sur ordinateur ; noter si elles citent nom et métier, un projet, un moyen de contact. Objectif : 4 sur 5.
2. **Premier écran (FR-001)** : à 360 × 640 et à 1440 × 900, le nom, l'accroche et les deux actions sont visibles sans défilement.
3. **Hauteur de l'accueil (SC-003)** : à 1440 × 900, la page fait au plus 2 250 px.
4. **Visuels (SC-002)** : aucune carte ni page n'affiche d'initiales ; la page d'un projet sans visuel n'a pas de grand bloc vide.
5. **Mobile** : à 360 px, aucune page ne défile horizontalement ; le menu s'ouvre, se ferme avec Échap, par un clic en dehors et après un choix ; le focus revient sur le bouton.
6. **Clavier** : tout l'accueil et la navigation se parcourent à la tabulation, avec un contour de focus visible en encre.
7. **Mouvement réduit** : avec la préférence système activée, le croquis du hero s'affiche sans tracé animé.
8. **Thèmes** : en clair et en sombre, les croquis restent lisibles et les pastilles de cadre contrastées.
9. **Sans script** : désactiver JavaScript ; le menu mobile s'ouvre encore et ses liens fonctionnent.
10. **Contenu (SC-007)** : chaque expérience, compétence et formation de l'ancien accueil se retrouve sur l'accueil ou sur À propos.

## 4. Lighthouse (SC-006)

Mobile, sur `/`, `/projects`, `/projects/kibreeze` et `/about` : 4 catégories ≥ 90, LCP < 2,5 s, CLS < 0,1. Noter les scores dans la PR.
