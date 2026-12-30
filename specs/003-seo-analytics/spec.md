# Feature Specification: Référencement, partage et mesure d'audience

**Feature Branch**: `003-seo-analytics`

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "Rendre le portfolio visible et mesurable (principe V de la constitution) : titre et description propres à chaque page, issus du contenu ; image de partage propre à chaque page, générée dans l'identité « Carnet d'ingénieur » ; URL canonique ; sitemap et robots.txt ; données structurées Person, et pour les projets si utile ; mesure d'audience respectueuse de la vie privée, sans cookie ni bannière, qui suit les pages vues, la provenance, les clics sur les projets, les téléchargements du CV et les contacts. Confidentialité : rien d'interne à Orange, projet MaxIt confidentiel. Site statique, Lighthouse ≥ 90 maintenu."

## Contexte

État du site en production le 2026-12-29, après la refonte 004 et la PR #9 :

- Chaque page a un titre. Seules la page À propos et les pages projet ont une description ; l'accueil et la page Projets n'en ont pas.
- Aucune balise de partage sur l'accueil, la page Projets et la page À propos. Les pages projet n'ont une image de partage que si leur visuel est une capture ; les projets à croquis, comme Kibreeze, n'en ont aucune. Un lien collé dans LinkedIn ou WhatsApp affiche donc au mieux un titre nu.
- Pas d'adresse canonique : `/projects?tech=react` et `/projects` sont vues comme deux pages.
- Ni sitemap, ni `robots.txt`, ni données structurées : un moteur de recherche ne sait pas que le site présente une personne, ni quelles pages il contient.
- Aucune mesure d'audience : Zobel ne sait pas si quelqu'un a ouvert le site après une candidature, ni d'où viennent les visites, ni si le CV est téléchargé.

Le site est servi à l'adresse `https://portfolio-phi-one-99.vercel.app`, déclarée à un seul endroit du contenu.

## Clarifications

### Session 2026-12-29

- Q : Quel budget pour la mesure d'audience ? → R : gratuit uniquement.
- Q : Domaine personnalisé dans cette spec ? → R : non, on garde l'adresse Vercel pour l'instant.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Un lien partagé donne envie de cliquer (Priority: P1)

Zobel colle l'adresse de son portfolio, ou celle d'un projet, dans un message LinkedIn, un e-mail de candidature ou une conversation WhatsApp. L'aperçu affiche une image propre à la page, dans l'identité du site, avec un titre et une phrase qui disent de quoi il s'agit.

**Why this priority**: c'est par des liens partagés que les recruteurs arrivent sur le site. Un aperçu vide ou générique fait perdre le clic avant même la visite.

**Independent Test**: coller l'adresse de l'accueil, de la page Projets, de la page À propos et de trois pages projet (une avec capture, une avec croquis, MaxIt) dans l'inspecteur de publication de LinkedIn et dans WhatsApp, puis comparer les aperçus.

**Acceptance Scenarios**:

1. **Given** l'adresse de n'importe quelle page publiée, **When** elle est partagée, **Then** l'aperçu montre un titre, une description et une grande image propres à cette page.
2. **Given** une page projet, **When** son aperçu s'affiche, **Then** l'image reprend le nom du projet, le nom de Zobel et le visuel du projet (capture ou croquis validé) ; un projet sans visuel a une image avec son nom seul, sans initiales.
3. **Given** la page MaxIt, **When** son aperçu s'affiche, **Then** l'image ne montre que ce que la page publie déjà (titre, croquis validé) et aucun élément interne.
4. **Given** la page Projets ouverte avec un filtre dans l'adresse, **When** l'adresse est partagée, **Then** l'aperçu est celui de la page Projets.

---

### User Story 2 - Un recruteur trouve Zobel par une recherche (Priority: P1)

Un recruteur tape « Zobel Nguening » ou le nom complet de Zobel dans un moteur de recherche. Le portfolio apparaît avec un titre et une description clairs, et les pages utiles (projets, À propos) sont connues du moteur.

**Why this priority**: un recruteur qui a reçu un CV vérifie souvent le nom en ligne. Le site doit être le premier résultat qui présente Zobel tel qu'il le souhaite.

**Independent Test**: passer les pages publiées dans un outil d'audit de référencement et dans un validateur de données structurées ; lire le sitemap et le `robots.txt` ; après la mise en ligne, soumettre le sitemap au moteur et suivre l'indexation.

**Acceptance Scenarios**:

1. **Given** n'importe quelle page publiée, **When** un moteur la lit, **Then** il trouve un titre, une description propre à la page et une adresse canonique absolue.
2. **Given** le sitemap, **When** on le lit, **Then** il liste toutes les pages publiées et seulement elles.
3. **Given** le `robots.txt`, **When** on le lit, **Then** il autorise l'exploration des pages publiées et indique l'adresse du sitemap.
4. **Given** l'accueil, **When** un validateur lit ses données structurées, **Then** il y trouve une personne avec le nom complet, le nom d'usage, le poste, la ville, le portrait et les profils publics, sans erreur et sans téléphone ni adresse précise.
5. **Given** une page projet, **When** un validateur lit ses données structurées, **Then** il y trouve le projet, son résumé, sa période et Zobel comme auteur, sans erreur.
6. **Given** un déploiement de prévisualisation ou une page d'erreur, **When** un moteur la lit, **Then** elle lui demande de ne pas l'indexer.

---

### User Story 3 - Zobel sait qui consulte son portfolio et ce qui l'intéresse (Priority: P2)

Après avoir envoyé des candidatures, Zobel ouvre un tableau de bord. Il voit le nombre de visites par page, leur provenance (LinkedIn, GitHub, recherche, lien direct, campagne), les projets ouverts, les téléchargements du CV et les clics vers ses moyens de contact. Les visiteurs ne voient aucune bannière et aucun cookie n'est déposé.

**Why this priority**: la mesure guide les prochaines décisions (quels projets mettre en avant, quel canal fonctionne), mais le site remplit déjà sa mission sans elle.

**Independent Test**: depuis un navigateur sans historique, visiter le site depuis un lien marqué d'une campagne, ouvrir un projet, télécharger le CV, cliquer sur Contact et sur GitHub ; vérifier que chaque action apparaît dans le tableau de bord et qu'aucun cookie ni identifiant n'a été stocké dans le navigateur.

**Acceptance Scenarios**:

1. **Given** une visite, **When** une page s'affiche, y compris lors d'une navigation interne sans rechargement, **Then** une page vue est comptée avec sa provenance.
2. **Given** une visite arrivée par un lien marqué d'une campagne (par exemple une candidature précise), **When** Zobel consulte le tableau de bord, **Then** il voit le nom de la campagne.
3. **Given** un clic sur un projet depuis l'accueil ou la page Projets, **When** Zobel consulte le tableau de bord, **Then** il voit quel projet a été ouvert et depuis quelle page.
4. **Given** un clic sur « Télécharger mon CV » depuis n'importe quelle page, **When** Zobel consulte le tableau de bord, **Then** le téléchargement est compté.
5. **Given** un clic sur Contact, sur l'e-mail ou sur un profil social, **When** Zobel consulte le tableau de bord, **Then** le clic est compté avec le canal choisi.
6. **Given** un clic sur un lien de projet (démo, code source), **When** Zobel consulte le tableau de bord, **Then** le clic est compté avec le projet et le type de lien.
7. **Given** n'importe quelle visite, **When** on inspecte le navigateur, **Then** aucun cookie, aucun identifiant persistant et aucune donnée personnelle n'est stocké, et aucune bannière n'est affichée.
8. **Given** un visiteur dont le navigateur bloque la mesure, **When** il utilise le site, **Then** tout fonctionne à l'identique, sans erreur visible.

---

### Edge Cases

- **Adresse avec filtres** : `/projects?tech=react` déclare `/projects` comme adresse canonique et n'apparaît pas dans le sitemap.
- **Projet sans visuel** : l'image de partage montre le nom du projet et celui de Zobel dans l'identité du site, jamais d'initiales.
- **Titre de projet long** : le texte de l'image de partage passe à la ligne et reste lisible dans un aperçu réduit ; il n'est jamais coupé au milieu d'un mot.
- **Projet confidentiel** : ni l'image de partage, ni les données structurées, ni les événements mesurés ne contiennent plus que ce que la page publie.
- **Changement de domaine** : si Zobel adopte un domaine personnalisé, une seule valeur change, toutes les adresses absolues (canoniques, sitemap, images de partage, données structurées) suivent.
- **Prévisualisations** : un déploiement autre que la production n'est jamais indexé et ne compte aucune visite.
- **Visites de Zobel** : Zobel peut exclure son propre navigateur de la mesure.
- **Robots** : les visites de robots connus ne sont pas comptées comme des visites.
- **Clic qui quitte le site** : un clic vers un profil externe, une démo ou l'e-mail est compté même si la page change aussitôt.
- **Ajout d'une page ou d'un projet** : la nouvelle page reçoit titre, description, adresse canonique, image de partage et place dans le sitemap sans intervention dans les composants ; s'il lui manque une description, la construction du site échoue avec un message qui nomme la page.

## Requirements *(mandatory)*

### Functional Requirements

**Métadonnées de page**

- **FR-001**: Chaque page publiée MUST avoir un titre et une description propres, tirés du contenu ; la description fait entre 50 et 160 caractères et n'est partagée par aucune autre page.
- **FR-002**: Chaque page publiée MUST déclarer une adresse canonique absolue, sans paramètre de filtre.
- **FR-003**: L'adresse du site MUST être déclarée à un seul endroit ; toutes les adresses absolues (canoniques, sitemap, images de partage, données structurées) en découlent.
- **FR-004**: Les pages MUST indiquer leur langue (français) et le nom du site aux réseaux sociaux.

**Partage**

- **FR-005**: Chaque page publiée MUST avoir une image de partage propre, au format paysage recommandé par les réseaux (1200 × 630 px), produite automatiquement à partir du contenu au moment de la construction du site, dans l'identité « Carnet d'ingénieur » (papier, encre, trait de marge, polices du site).
- **FR-006**: L'image de partage d'une page projet MUST montrer le nom du projet, le nom de Zobel et le visuel principal du projet (capture ou croquis validé) ; sans visuel, le nom seul. Celle de l'accueil montre le nom, le titre de poste et le croquis du hero ; celles des pages Projets et À propos montrent leur titre et le nom de Zobel.
- **FR-007**: Les aperçus MUST s'afficher en grand format sur les réseaux qui le proposent, avec un texte alternatif pour l'image.

**Exploration et indexation**

- **FR-008**: Le site MUST publier un sitemap qui liste toutes les pages publiées et seulement elles, chacune avec son adresse canonique.
- **FR-009**: Le site MUST publier un `robots.txt` qui autorise les pages publiées, exclut les adresses techniques et indique le sitemap.
- **FR-010**: Les déploiements autres que la production et les pages d'erreur MUST demander aux moteurs de ne pas les indexer.

**Données structurées**

- **FR-011**: L'accueil et la page À propos MUST décrire Zobel comme une personne : nom complet tel qu'il figure dans le profil (Zobel Ulrich Nguening Tchomgui), nom d'usage (Zobel Nguening), poste, ville et pays, portrait, adresse du site et profils publics. Le téléphone, l'adresse précise et tout document d'identité MUST en être absents.
- **FR-012**: Chaque page projet MUST décrire le projet : nom, résumé, période, technologies et Zobel comme auteur ; l'image et les liens n'y figurent que si la page les publie.
- **FR-013**: Les données structurées MUST être tirées du contenu et passer un validateur public sans erreur.

**Mesure d'audience**

- **FR-014**: La mesure MUST respecter la vie privée : aucun cookie, aucun identifiant persistant dans le navigateur, aucune donnée personnelle collectée, aucune adresse IP conservée, et donc aucune bannière de consentement.
- **FR-015**: La mesure MUST compter les pages vues, y compris lors des navigations internes, avec leur provenance (site d'origine et paramètres de campagne).
- **FR-016**: La mesure MUST compter, comme événements nommés : l'ouverture d'un projet (projet et page d'origine), le téléchargement du CV (page d'origine), le contact (canal : e-mail, GitHub, LinkedIn, X) et les liens de projet (projet et type de lien).
- **FR-017**: Zobel MUST pouvoir consulter ces données dans un tableau de bord, par période, par page, par provenance et par événement.
- **FR-017a**: La mesure MUST reposer sur une offre gratuite, sans abonnement, qui couvre les pages vues et les événements de FR-016.
- **FR-018**: La mesure MUST être active seulement en production, ignorer les robots connus, et permettre à Zobel d'exclure son propre navigateur.
- **FR-019**: Si la mesure est bloquée ou indisponible, le site MUST fonctionner à l'identique, sans erreur visible ni retard de navigation.
- **FR-020**: Le pied de page MUST indiquer en une phrase que la mesure d'audience est anonyme et sans cookie.

**Contraintes transverses**

- **FR-021**: La construction du site MUST échouer, avec un message qui nomme la page et le champ, si une page publiée n'a pas de titre, de description valide ou d'image de partage.
- **FR-022**: Les images de partage, les données structurées et les noms d'événements MUST respecter la confidentialité (principe VII) : aucune adresse interne, aucun élément interne à Orange, rien de plus que ce que la page publie.
- **FR-023**: Les textes ajoutés MUST suivre les règles éditoriales du site : français, pas de tiret long.
- **FR-024**: Les adresses actuelles des pages et du CV MUST rester valides.

### Key Entities

- **Métadonnées de page** : titre, description, adresse canonique, image de partage et son texte alternatif. Tirées du contenu de chaque page (profil, fiches de projet, textes des pages).
- **Image de partage** : image paysage propre à une page, produite à la construction à partir de ses métadonnées et de son visuel.
- **Identité de la personne** : nom complet, nom d'usage, poste, ville, portrait, profils publics. Tirée du profil ; ne contient jamais le téléphone.
- **Événement mesuré** : nom (ouverture de projet, téléchargement du CV, contact, lien de projet) et propriétés non personnelles (projet, page d'origine, canal, type de lien).
- **Adresse du site** : la valeur unique dont découlent toutes les adresses absolues.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100 % des pages publiées ont un titre, une description unique, une adresse canonique et une image de partage ; la construction échoue sinon.
- **SC-002**: L'audit de référencement Lighthouse donne 100 sur l'accueil, la page Projets, une page projet et la page À propos, et les trois autres catégories restent ≥ 90 ; LCP < 2,5 s.
- **SC-003**: Partagées dans LinkedIn et WhatsApp, l'accueil, la page Projets, la page À propos et trois pages projet (capture, croquis, MaxIt) affichent un aperçu complet : titre, description et grande image propres.
- **SC-004**: Le validateur de données structurées ne relève aucune erreur sur l'accueil, la page À propos et chaque page projet.
- **SC-005**: Le sitemap contient exactement les pages publiées : aucune page manquante, aucune adresse en erreur ou filtrée.
- **SC-006**: Lors du test de US3, chacune des actions suivies (page vue, campagne, projet ouvert, CV, contact, lien de projet) apparaît dans le tableau de bord, et l'inspection du navigateur ne montre aucun cookie ni identifiant stocké.
- **SC-007**: Quatre semaines après la soumission du sitemap, une recherche du nom « Zobel Nguening » affiche le portfolio en première page de résultats.

## Assumptions

- La mesure d'audience repose sur une offre gratuite, sans abonnement (décision de Zobel du 2026-12-29). Un quota mensuel est acceptable tant qu'il couvre largement le trafic d'un portfolio ; une offre qui ne compte pas les événements de FR-016 sans payer ne convient pas.
- Le site reste sur `https://portfolio-phi-one-99.vercel.app` pour l'instant (décision de Zobel du 2026-12-29). Un domaine personnalisé viendra plus tard ; grâce à FR-003, il ne changera qu'une valeur, et l'ancienne adresse devra alors rediriger vers la nouvelle.
- Zobel crée lui-même les comptes nécessaires (tableau de bord de mesure, console du moteur de recherche) et y soumet le sitemap ; la spec livre ce qu'il faut pour les relier.
- L'adresse e-mail est déjà publique sur le site ; elle n'est pas ajoutée aux données structurées pour limiter le spam.
- Les clics sur le CV sont comptés depuis le site ; un téléchargement par lien direct vers le PDF, hors du site, n'est pas mesuré.
- Toutes les pages publiées, y compris MaxIt et les challenges du « Labs », sont indexables : elles ne publient rien de confidentiel.
- Les images de partage sont validées par Zobel avant publication, comme les croquis de la spec 004.
- La version anglaise (spec 009), le formulaire de contact (spec 005) et le nettoyage du code mort (spec 006) restent hors périmètre.
- Cette feature s'appuie sur les fiches de la spec 002 et sur l'identité visuelle de la spec 004, toutes deux en production.
