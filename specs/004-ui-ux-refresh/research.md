# Research: Refonte UI/UX « Carnet d'ingénieur »

Décisions prises pour le plan de la spec 004. Chaque décision donne le choix, sa raison et les options écartées.

## R1. Direction visuelle et tokens

**Sujet** : le portfolio d'un ingénieur fullstack de Douala, qui construit des mini apps et des services web, et qui dessine. **Public** : recruteurs, puis clients freelance, puis pairs. **Tâche principale** : dire en 10 secondes qui il est, ce qu'il a construit, comment le joindre.

**Image de référence** : le cahier d'écolier francophone, celui qu'on utilise du Cameroun à la France. Papier blanc réglé, marge verticale rouge à gauche, et le bleu du stylo à bille. Dans ce cahier, la marge porte les dates et les remarques du professeur ; le corps de la page porte le travail.

### Premier jet, puis révision

Premier jet : papier crème, titres en serif, croquis bruns, accent ocre. **Rejeté à la relecture** : c'est exactement le registre par défaut des pages générées (fond crème proche de `#F4F1EA`, serif contrastée, accent terre cuite). Un « carnet » y glisse naturellement ; il faut l'en empêcher.

Révision :

- **Papier froid**, pas crème : le blanc légèrement bleuté d'un cahier neuf.
- **Encre bleue de stylo à bille** comme seule couleur d'accent, pour les croquis, les liens et les actions. C'est la couleur la plus reconnaissable du cahier d'écolier, et elle n'appartient à aucun des registres par défaut.
- **Marge rouge** comme unique élément structurel : un trait vertical qui sépare la colonne de marge du contenu. Elle porte de l'information (périodes, cadres, annotations), comme dans un vrai cahier.
- **Pas de serif.** Une sans-serif conçue pour la lisibilité, et une écriture manuscrite réservée aux annotations.
- **Pas de quadrillage sur toute la page.** Les lignes du cahier n'apparaissent que dans les cadres des croquis et le visuel de repli.

### Couleurs

| Nom | Clair | Sombre | Rôle | Contraste sur le papier (clair / sombre) |
|---|---|---|---|---|
| papier | `#F7F8FA` | `#141B26` | fond | |
| graphite | `#1E2430` | `#E7EAF0` | texte | 14,64 / 14,35 |
| crayon | `#566070` | `#A2ABBA` | texte secondaire | 5,98 / 7,47 |
| encre | `#1F3F99` | `#A9BDFF` | accent, croquis, liens, actions | 8,86 / 9,39 |
| réglure | `#CBD5EC` | `#2B3A52` | lignes du cahier, bordures | décoratif |
| marge | `#C8463D` | `#E27D72` | trait de marge seulement, jamais du texte | 4,49 / 6,10 |

Le thème sombre est « le cahier sous la lampe » : un papier bleu nuit, une encre éclaircie. Ce n'est pas un noir neutre avec un accent vif.

### Couleurs de contexte (FR-012)

Chaque cadre devient une pastille teintée, avec un texte foncé en clair et un texte clair en sombre. Contrastes mesurés le 2026-12-28 :

| Cadre | Clair (fond / texte) | Ratio | Sombre (fond / texte) | Ratio |
|---|---|---|---|---|
| Orange Cameroun | `#FBE9DF` / `#8A3A12` | 6,61 | `#3A2418` / `#F2B596` | 8,18 |
| Employeur | `#E3EAF8` / `#24448F` | 7,57 | `#1C2840` / `#AFC3F2` | 8,35 |
| Client | `#DDF0F1` / `#1D5E66` | 6,26 | `#15302F` / `#99D3D8` | 8,47 |
| Freelance | `#ECE6F7` / `#563C8F` | 7,06 | `#271F3A` / `#C7B6EE` | 8,45 |
| Personnel | `#E2F1E6` / `#2A6440` | 6,00 | `#18301F` / `#A6D8B4` | 8,84 |
| Challenge | `#F6E4EC` / `#8A2F59` | 6,55 | `#36202A` / `#EDB0CB` | 8,36 |

**Écartés** : garder `#fd7fa4` en accent (2,4:1 sur blanc, et sans lien avec le sujet) ; un fond « blueprint » bleu foncé en clair comme en sombre (thème clair perdu, et cliché de l'ingénieur).

## R2. Typographie

- **Texte et titres** : Atkinson Hyperlegible Next, police variable (graisses 200 à 800), conçue par le Braille Institute pour la lisibilité. Elle couvre le français. Le choix a du sens pour un site jugé en quelques secondes par des recruteurs, sur tous les écrans. Une seule famille : les titres se distinguent par la graisse (700 à 800) et la taille, pas par une seconde police.
- **Annotations** : Kalam (graisse 400), une écriture au feutre, lisible, avec les accents. Elle sert uniquement aux annotations (au plus une par écran, FR-020). Ce n'est jamais un texte de lecture.
- **Chargement** : `next/font/google`. Les fichiers sont téléchargés au build et servis par le site en `woff2`, avec un remplacement métrique automatique pour éviter les sauts de mise en page (FR-018, SC-006). Aucune dépendance ajoutée.
- **Échelle** (gamme classique de *The Elements of Typographic Style*) : 14, 17, 21, 28, 36, 48, 60 px. Corps du texte à 17 px, interligne 1,6, au plus 70 caractères par ligne. Le `h1` du hero passe de 36 px à 360 px de large à 60 px sur ordinateur (`clamp`). Lettrage légèrement resserré au-dessus de 36 px.
- Les 5 fichiers Barlow `.ttf` et les utilitaires `font-barlow*` sont retirés.

**Écartés** : Caveat (l'écriture manuscrite la plus utilisée par défaut) ; Barlow (aucun lien avec la direction, 5 fichiers non optimisés) ; un serif de titrage (voir R1).

## R3. Croquis des projets : format et affichage

- **Format** : un fichier SVG par projet, dans le dossier de sa fiche (`src/content/projects/<id>/sketch.svg`). Il est importé de façon statique, comme les captures. Trait unique, épaisseur 2, extrémités arrondies, tracés légèrement irréguliers pour l'effet main levée. Le fichier ne contient ni texte, ni couleur, ni police : seulement des tracés.
- **Affichage adapté au thème (FR-021)** : le SVG sert de masque CSS (`mask-image`) sur un bloc dont la couleur de fond est l'encre du thème. Le même fichier s'affiche en bleu sur papier clair et en bleu clair sur papier nuit, sans deuxième fichier et sans l'injecter dans le HTML. Le bloc porte `role="img"` et le texte alternatif de la fiche.
- **Cadre** : le croquis est posé sur un cadre au fond réglé (lignes de cahier en dégradé CSS, couleur `réglure`), aux proportions 4:3.

**Écartés** : SVG inline dans un composant par projet (violerait le principe III : un projet ne modifie pas de composant) ; un plugin SVGR (dépendance et configuration Turbopack en plus, pour un gain nul) ; `<img src=svg>` (couleur figée, illisible dans un des deux thèmes).

## R4. Validation des croquis par Zobel (FR-025)

- Une illustration se déclare avec `approved: true` une fois validée par Zobel. Sans ce champ, le chargeur l'ignore : le projet garde son visuel de repli et le build ne casse pas.
- Les croquis sont proposés à Zobel sur une planche de validation : une page de l'aperçu Vercel, ou les fichiers eux-mêmes. Il valide, demande une retouche ou refuse, croquis par croquis.
- Un test vérifie que chaque projet mis en avant a une capture ou une illustration validée (FR-007). Il échoue tant que les croquis des projets mis en avant ne sont pas validés : la PR ne peut pas être fusionnée avant.

## R5. Croquis du hero et animation unique (FR-019)

- Le hero affiche un croquis propre au site : un téléphone avec une mini app, relié par un trait à un écran d'ordinateur. Il dit « des mini apps et des services web » sans un mot. C'est un élément du site, pas un contenu de projet : il vit dans un composant, en SVG inline, ce qui permet l'animation.
- **Animation** : le tracé se dessine une fois au chargement, en 1,4 s environ (`stroke-dashoffset`, en CSS seulement). Avec `prefers-reduced-motion: reduce`, le croquis est affiché directement. Aucune autre animation non déclenchée par le visiteur sur le site. Les transitions de survol se limitent à la couleur et au soulignement.
- Le croquis est décoratif (`aria-hidden`) : le texte du hero porte l'information.
- Le portrait quitte le hero pour la page À propos. Il reste en petit, rond, dans la barre de navigation, à côté du nom.

## R6. Mise en page

Contenu aligné à gauche. Une colonne de marge à gauche, séparée par le trait rouge, porte les métadonnées : périodes, cadres, annotations.

```text
Ordinateur (≥ 1024 px)
┌──────────────────────────────────────────────────────────────┐
│ (o) Zobel Nguening            Projets  À propos  Contact  ☾  │
├────────────┬─────────────────────────────────────────────────┤
│ Douala     │ Zobel Nguening                     ╭──────╮     │
│            │ Je conçois et livre des mini apps  │ ▭▭▭  │~~~▭ │
│            │ et des services web, de l'analyse  │ ▭▭   │     │
│            │ du besoin au suivi en production.  ╰──────╯     │
│            │ [Voir mes projets]  [Télécharger mon CV]        │
├────────────┼─────────────────────────────────────────────────┤
│ « choisis  │ Projets mis en avant                            │
│  par moi » │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐     │
│            │ │croquis │ │croquis │ │croquis │ │capture │     │
│            │ └────────┘ └────────┘ └────────┘ └────────┘     │
├────────────┼─────────────────────────────────────────────────┤
│ 2025 →     │ Développeur fullstack, INGSi en mission chez    │
│ 2023 →     │ Orange Cameroun ; co-fondateur de PhiBrain ...  │
└────────────┴─────────────────────────────────────────────────┘

Mobile (360 px) : la marge passe au-dessus de chaque bloc, en petit,
le trait rouge devient un court trait horizontal.
┌────────────────────────┐
│ (o) Zobel Nguening  ☰ ☾│
├────────────────────────┤
│ Zobel Nguening         │
│ Je conçois et livre... │
│ [Voir mes projets]     │
│ [Télécharger mon CV]   │
│    croquis (réduit)    │
└────────────────────────┘
```

- **Cartes de projets** : le cadre du croquis ou de la capture d'abord, puis le titre en 21 px gras, le résumé, le cadre et la période dans une ligne en petit, au plus 5 technologies en texte simple séparé par des virgules (au lieu de pastilles), et les liens en bas. Ni ombre ni survol animé ; au survol, seul le titre se souligne en encre.
- **Page projet** : deux colonnes sur ordinateur. À gauche, le résumé, puis le croquis ou la capture en taille moyenne, puis l'étude de cas. À droite, un panneau qui reste visible au défilement : rôle, période, cadre, technologies, liens. Sans capture ni illustration validée, il n'y a pas de visuel (FR-008).
- **Visuel de repli** : le titre du projet écrit sur un fond réglé, avec le trait de marge. Il remplace les initiales partout.

**Écartés** : une grille de cartes identiques avec ombre (registre « kit SaaS ») ; une numérotation 01 / 02 / 03 des projets (ce n'est pas une séquence).

## R7. Navigation et menu mobile (FR-013 à FR-016)

- La barre de navigation contient : le portrait rond et le nom (lien vers l'accueil), puis Projets, À propos, Contact, puis le bouton de thème.
- Sous 640 px, les trois liens passent dans un menu. Il utilise l'API Popover native : `<button popovertarget>` et `<div popover>`. Elle ouvre et ferme sans script, ferme avec Échap et par un clic en dehors, et rend le focus au bouton. Un petit script ferme le menu après une navigation interne, car Next.js ne recharge pas la page.
- Sans script, le bouton ouvre quand même le menu (Popover est déclaratif), ce qui couvre le cas limite de la spec.
- Contact : `mailto:` vers l'adresse publique du profil, jusqu'à la spec 005.
- Le bouton de thème garde son comportement actuel (classe `dark`, mémorisation, sans clignotement) et quitte sa position absolue.

**Écartés** : `<details>` (ne se ferme ni avec Échap ni par un clic en dehors, sans script) ; une bibliothèque de menu (dépendance inutile, principe VI).

## R8. Contenu de l'accueil

- **Accroche** (nouveau champ `pitch` du profil, à valider par Zobel) : « Je conçois et livre des mini apps et des services web, de l'analyse du besoin jusqu'au suivi en production. »
- **Sous l'accroche** : le poste actuel en une ligne, « Développeur fullstack chez INGSi, en mission chez Orange Cameroun ». Dans le hero, le titre « Ingénieur Logiciel Fullstack » n'apparaît qu'une fois, sous le nom (FR-002).
- **Parcours court** : au plus 4 lignes (rôle, organisation, période), tirées des expériences principales, puis le lien « Lire mon parcours complet » vers À propos.
- **Compétences du quotidien** : 10 à 12 compétences marquées dans `skills.ts`, sur une seule ligne de texte.

## R9. Tests et vérifications

- Vitest : schéma de l'illustration (texte alternatif obligatoire, fichier présent), priorité du visuel principal, illustration ignorée sans `approved`, sélection des compétences du quotidien (≤ 12, toutes présentes dans la liste complète), projets mis en avant avec un visuel, contrastes de la palette et des contextes.
- Manuel ([quickstart.md](quickstart.md)) : 10 secondes sur l'accueil avec 5 personnes (SC-001), 360 px sans défilement horizontal, menu au clavier, mouvement réduit, deux thèmes, Lighthouse mobile sur 4 pages.
- La skill `web-design-guidelines` relit les composants à la fin (T051 de la spec 002, repris ici).
