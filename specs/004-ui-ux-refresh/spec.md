# Feature Specification: Refonte UI/UX « Carnet d'ingénieur »

**Feature Branch**: `004-ui-ux-refresh`

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "Refonte UI/UX du portfolio selon la direction « Carnet d'ingénieur » choisie par Zobel le 2026-12-28. Le site doit répondre en moins de 10 secondes à : qui est-il, qu'a-t-il construit, comment le contacter. Chaque projet sans capture reçoit une illustration au trait qui remplace les initiales ; nouvel ordre de l'accueil avec deux actions ; navigation avec Contact et menu mobile ; polices optimisées ; palette propre au site ; page projet sans visuel géant ; cartes revues. Les changements peuvent casser l'existant."

## Contexte

Constats faits sur les captures du site le 2026-12-28 :

- 3 des 4 projets mis en avant n'ont pas de capture. Ils affichent de grands aplats violets ou orange marqués « KI », « CO », « MA », juste sous le hero. Sur la page du projet, ce même aplat occupe toute la largeur du contenu.
- L'accueil déroule tout le CV : 5 expériences avec toutes leurs réalisations, une cinquantaine de pastilles de compétences, puis la formation. Il fait près de 3 hauteurs d'écran sur un ordinateur.
- Le hero commence par « Hey, je suis… », répète ensuite le titre de poste et ne propose aucune action. Le CV se télécharge depuis le bas de la carte Expérience, et le contact n'existe que sous forme d'icônes dans le pied de page.
- La navigation n'a que deux liens (À propos, Projets). Sur mobile, le bouton de thème flotte sous la barre et le portrait disparaît.
- Les couleurs sont celles d'un réglage par défaut. Les couleurs de contexte sont très saturées et se heurtent.

La direction retenue s'appuie sur ce qui distingue Zobel : il dessine. Le site prend l'allure d'un carnet d'ingénieur. Chaque projet est représenté par un croquis au trait de son écran ou de son parcours, et quelques annotations à la main guident le regard.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Un recruteur sait en 10 secondes qui est Zobel, ce qu'il a construit et comment le joindre (Priority: P1)

Un recruteur arrive sur l'accueil depuis LinkedIn, sur son téléphone ou son ordinateur. Sans faire défiler, il lit le nom de Zobel, ce qu'il construit en une phrase, et voit deux actions : voir ses projets et télécharger son CV. Juste en dessous, il voit les projets mis en avant. Le contact est accessible depuis la navigation.

**Why this priority**: c'est la mission du site fixée par la constitution. Aujourd'hui, aucune action n'est proposée dans le premier écran, et le contact est caché dans le pied de page.

**Independent Test**: montrer l'accueil 10 secondes à 5 personnes qui ne connaissent pas Zobel, sur mobile puis sur ordinateur, et leur demander qui il est, un projet qu'il a construit, et comment le contacter.

**Acceptance Scenarios**:

1. **Given** l'accueil sur un écran de 360 × 640 px ou de 1440 × 900 px, **When** il s'affiche, **Then** le nom, une phrase qui dit ce que Zobel construit, et les actions « Voir mes projets » et « Télécharger mon CV » sont visibles sans défilement.
2. **Given** le hero, **When** on le lit, **Then** le titre de poste n'apparaît qu'une seule fois, et le poste actuel est cité avec son cadre (mission pour Orange Cameroun).
3. **Given** l'accueil, **When** on fait défiler, **Then** l'ordre est : hero, projets mis en avant, parcours court, puis une invitation à lire la page À propos ; le détail des expériences et la liste complète des compétences n'y sont plus.
4. **Given** n'importe quelle page, **When** le visiteur cherche à contacter Zobel, **Then** il trouve « Contact » dans la navigation, qui ouvre un message à son adresse e-mail.
5. **Given** l'action « Télécharger mon CV », **When** elle est activée, **Then** le CV PDF se télécharge sous un nom lisible.

---

### User Story 2 - Chaque projet a un visuel qui raconte ce qu'il fait (Priority: P1)

Le visiteur parcourt les projets. Chaque projet sans capture montre un croquis au trait propre à ce projet : l'écran principal ou le parcours qui le résume, par exemple le panier de séjour envoyé par WhatsApp pour Kibreeze. Plus aucune carte n'affiche de grandes initiales.

**Why this priority**: c'est le plus gros défaut visuel du site, et il touche les projets les plus importants. Les captures dépendent de Zobel et de ses clients ; les croquis règlent le problème sans les attendre.

**Independent Test**: ouvrir l'accueil, la page Projets et la page de chaque projet mis en avant ; aucun visuel principal ne doit montrer d'initiales.

**Acceptance Scenarios**:

1. **Given** un projet avec une capture, **When** sa carte s'affiche, **Then** la capture reste le visuel principal.
2. **Given** un projet sans capture mais avec une illustration déclarée dans sa fiche, **When** sa carte ou sa page s'affiche, **Then** l'illustration est le visuel principal, avec un texte alternatif qui décrit ce qu'elle montre.
3. **Given** un projet sans capture ni illustration, **When** sa carte s'affiche, **Then** il reçoit un visuel de repli sobre (titre et cadre du projet sur un fond discret), jamais des initiales en grand.
4. **Given** la page d'un projet dont le seul visuel est un repli, **When** elle s'affiche, **Then** aucun grand visuel n'occupe la page ; le contenu commence par le résumé et les informations clés.
5. **Given** le projet confidentiel MaxIt, **When** son illustration s'affiche, **Then** elle montre un écran de mini app générique, sans logo, nom d'offre, chiffre ni élément d'interface réel.
6. **Given** une illustration déclarée dont le fichier est introuvable, ou sans texte alternatif, **When** le site est construit, **Then** la construction échoue en nommant la fiche et le champ.

---

### User Story 3 - Naviguer sur mobile sans gêne (Priority: P2)

Sur un téléphone, le visiteur ouvre le menu, choisit une page, change de thème. Rien ne déborde, rien ne flotte par-dessus le contenu.

**Why this priority**: la majorité des visites venant des réseaux se fait sur mobile, mais le site reste utilisable aujourd'hui malgré ses défauts.

**Independent Test**: parcourir toutes les pages à 360 px de large, au doigt puis au clavier.

**Acceptance Scenarios**:

1. **Given** un écran de 360 px, **When** une page s'affiche, **Then** aucun défilement horizontal n'apparaît et le bouton de thème fait partie de la barre de navigation.
2. **Given** le menu mobile fermé, **When** le visiteur l'ouvre, **Then** il voit Projets, À propos et Contact ; il le ferme avec le même bouton, avec Échap, ou en choisissant une page ; le focus revient sur le bouton du menu.
3. **Given** la navigation, **When** le visiteur est sur une page, **Then** le lien de cette page est signalé comme page courante, visuellement et pour les lecteurs d'écran.

---

### User Story 4 - Une identité visuelle propre à Zobel (Priority: P2)

Le visiteur perçoit un site cohérent et personnel : une typographie choisie, une palette qui n'est pas celle d'un modèle, des couleurs de contexte calmes, quelques annotations manuscrites utiles et un seul moment animé.

**Why this priority**: la différence se joue ici face aux autres candidats, mais le site répond déjà à sa mission avec US1 et US2.

**Independent Test**: comparer l'accueil en thème clair et en thème sombre ; vérifier le contraste, l'animation unique et son absence en mouvement réduit.

**Acceptance Scenarios**:

1. **Given** les deux thèmes, **When** une page s'affiche, **Then** les textes, les boutons, les croquis et les couleurs de contexte respectent les contrastes WCAG 2.2 AA.
2. **Given** l'accueil, **When** il se charge pour la première fois, **Then** au plus une animation se joue (le tracé d'un croquis) ; avec la préférence « réduire les animations », elle ne se joue pas et le croquis s'affiche directement.
3. **Given** une annotation manuscrite, **When** elle s'affiche, **Then** elle apporte une information (par exemple, signaler le parcours clé d'un croquis) et son texte reste lisible par les lecteurs d'écran ou est ignoré s'il est purement décoratif.
4. **Given** le premier affichage d'une page, **When** les polices se chargent, **Then** le texte est lisible tout de suite et la mise en page ne saute pas.

---

### User Story 5 - La page À propos porte le parcours détaillé (Priority: P3)

Le visiteur qui veut en savoir plus ouvre la page À propos. Il y trouve la présentation de Zobel, toutes ses expériences avec leurs réalisations, ses compétences complètes par domaine, sa formation et ses moyens de contact.

**Why this priority**: c'est le contenu retiré de l'accueil par US1 ; il doit rester accessible, mais il sert un visiteur déjà intéressé.

**Independent Test**: vérifier que chaque information présente sur l'accueil actuel se retrouve sur l'accueil refondu ou sur la page À propos.

**Acceptance Scenarios**:

1. **Given** la page À propos, **When** elle s'affiche, **Then** elle contient, dans l'ordre : présentation, expériences détaillées, compétences par domaine, formation, contact et téléchargement du CV.
2. **Given** l'accueil refondu, **When** on le compare à l'accueil actuel, **Then** aucune information du parcours n'a disparu du site.

---

### Edge Cases

- Un projet des Labs (challenge) n'a ni capture ni illustration : il reçoit le repli sobre, en petit, sans occuper l'espace d'un projet mis en avant.
- Une illustration au trait doit rester lisible dans les deux thèmes : le trait s'adapte au thème au lieu d'être une image figée claire sur fond sombre.
- Le menu mobile doit rester utilisable si le script de la page n'est pas encore chargé : les liens de navigation restent atteignables.
- Un titre de projet très long ne doit ni déborder de sa carte ni masquer le cadre et la période.
- Le portrait est absent ou ne se charge pas : le hero reste équilibré et lisible.
- Le visiteur arrive directement sur la page d'un projet depuis un partage : il retrouve la navigation, le contact et le retour à la liste des projets.

## Requirements *(mandatory)*

### Functional Requirements

**Accueil et appels à l'action**

- **FR-001**: L'accueil MUST afficher, dans le premier écran à 360 × 640 px et à 1440 × 900 px, le nom de Zobel, une phrase qui dit ce qu'il construit, et deux actions : « Voir mes projets » (vers la page Projets) et « Télécharger mon CV ».
- **FR-002**: Le titre de poste MUST n'apparaître qu'une fois dans le hero ; la formule « Hey, je suis » est retirée.
- **FR-003**: L'accueil MUST suivre l'ordre : hero, projets mis en avant, parcours court (au plus 4 lignes : poste, cadre, période), invitation vers la page À propos.
- **FR-004**: L'accueil MUST montrer au plus 12 compétences, celles que Zobel utilise au quotidien ; la liste complète passe sur la page À propos.

**Visuels des projets**

- **FR-005**: Une fiche de projet MUST pouvoir déclarer une illustration au trait, avec un texte alternatif obligatoire et une annotation facultative, sans modifier aucun composant.
- **FR-006**: Le visuel principal d'un projet MUST être choisi dans cet ordre : capture désignée, première capture, illustration, logo, repli sobre ; les initiales en grand MUST disparaître.
- **FR-007**: Chaque projet mis en avant MUST avoir une capture ou une illustration.
- **FR-008**: La page d'un projet MUST ne pas afficher de grand visuel quand seul le repli est disponible, et MUST présenter dans un panneau visible le rôle, la période, le cadre, les technologies et les liens.
- **FR-009**: L'illustration d'un projet confidentiel MUST rester générique : aucun logo, nom d'offre, chiffre ou élément d'interface réel.
- **FR-010**: Une illustration déclarée sans fichier ou sans texte alternatif MUST faire échouer la construction en nommant la fiche et le champ.

**Cartes de projets**

- **FR-011**: Les cartes MUST garder les informations de la spec 002 (cadre, période, titre, résumé, 3 à 5 technologies, liens) avec une hiérarchie plus claire : le titre et le visuel d'abord, les liens regroupés en bas.
- **FR-012**: Les couleurs de contexte MUST être désaturées et garder un contraste AA pour le texte qu'elles portent, dans les deux thèmes.

**Navigation**

- **FR-013**: La navigation MUST proposer Projets, À propos et Contact ; Contact ouvre un message à l'adresse e-mail publique de Zobel tant que la page de contact (spec 005) n'existe pas.
- **FR-014**: Sous une largeur à définir dans le plan, la navigation MUST passer dans un menu qui s'ouvre et se ferme au doigt et au clavier, se ferme avec Échap, et rend le focus au bouton du menu.
- **FR-015**: Le bouton de thème MUST faire partie de la barre de navigation à toutes les largeurs.
- **FR-016**: Le nom de Zobel MUST apparaître dans la barre de navigation et mener à l'accueil.

**Identité visuelle**

- **FR-017**: Le site MUST utiliser une palette propre, définie pour les deux thèmes, et une échelle typographique unique appliquée à tous les titres et textes.
- **FR-018**: Les polices MUST être servies par le site lui-même, et le texte MUST rester lisible pendant leur chargement sans décalage de mise en page.
- **FR-019**: Le site MUST jouer au plus une animation non déclenchée par le visiteur (le tracé d'un croquis sur l'accueil), et aucune quand la préférence « réduire les animations » est active.
- **FR-020**: Les annotations manuscrites MUST rester rares (au plus une par écran) et utiles ; une annotation porteuse d'information MUST exister aussi sous forme de texte accessible.
- **FR-021**: Les croquis MUST rester lisibles dans les deux thèmes.

**Page À propos**

- **FR-022**: La page À propos MUST contenir la présentation, les expériences détaillées, les compétences complètes par domaine, la formation, les moyens de contact et le téléchargement du CV.

**Contraintes transverses**

- **FR-023**: Les adresses actuelles des pages (`/`, `/projects`, `/projects/<id>`, `/about`) MUST rester valides.
- **FR-024**: Les textes ajoutés MUST respecter les règles éditoriales du site : français, pas de tiret long, aucune information confidentielle.
- **FR-025**: Les croquis et les annotations MUST être proposés dans un style commun, puis validés un par un par Zobel avant publication ; un croquis non validé n'est pas publié et le projet garde son visuel de repli. Zobel peut remplacer un croquis par son propre dessin sans modifier de composant.

### Key Entities

- **Illustration** : croquis au trait propre à un projet. Attributs : fichier, texte alternatif, annotation facultative, validation par Zobel. Déclarée dans la fiche du projet, elle sert de visuel principal en l'absence de capture.
- **Visuel principal** : ce que montre une carte ou une page de projet. Il est choisi selon la priorité de FR-006 ; le repli sobre remplace les initiales.
- **Accroche** : la phrase du hero qui dit ce que Zobel construit. Elle vit dans le contenu du profil, comme les autres textes.
- **Compétences du quotidien** : une sélection d'au plus 12 compétences, tirée de la liste complète, affichée sur l'accueil.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Au moins 4 personnes sur 5, après 10 secondes sur l'accueil, citent le nom et le métier de Zobel, au moins un projet qu'il a construit, et un moyen de le contacter, sur mobile comme sur ordinateur.
- **SC-002**: Aucune carte ni page de projet n'affiche d'initiales comme visuel principal ; 100 % des projets mis en avant ont une capture ou une illustration.
- **SC-003**: L'accueil tient en au plus 2,5 hauteurs d'écran à 1440 × 900 px, contre près de 3 aujourd'hui.
- **SC-004**: Le téléchargement du CV et le contact sont accessibles en une action depuis n'importe quelle page.
- **SC-005**: Aucun défilement horizontal à 360 px sur toutes les pages ; tout est utilisable au clavier ; un audit d'accessibilité automatique ne relève aucune violation dans les deux thèmes.
- **SC-006**: Lighthouse mobile ≥ 90 dans les quatre catégories sur l'accueil, la page Projets, une page projet et la page À propos ; LCP < 2,5 s ; aucun décalage de mise en page visible au chargement des polices (CLS < 0,1).
- **SC-007**: Aucune information du parcours présente sur l'accueil actuel ne disparaît du site.

## Assumptions

- L'adresse e-mail de Zobel est déjà publique dans le pied de page ; le lien Contact l'utilise jusqu'à la spec 005.
- La police actuelle peut être remplacée ; le choix des polices et de la palette est fait dans le plan, à partir de la direction « Carnet d'ingénieur ».
- Les croquis sont dessinés pour Zobel, qui valide chacun (décision du 2026-12-28) ; un croquis validé se marque comme tel dans la fiche, sur le modèle des captures confidentielles.
- L'accroche du hero et la sélection des compétences du quotidien sont rédigées en premier jet, puis validées par Zobel.
- Les adresses et le contenu des fiches de la spec 002 restent tels quels ; seule l'illustration s'ajoute aux fiches.
- La version anglaise reste hors périmètre (spec 009), tout comme la page de contact avec formulaire (spec 005) et le référencement (spec 003).
- Cette feature s'appuie sur les fiches de la spec 002 (PR #4 et #5), qui doivent être fusionnées avant elle.
