# Contrat : mesure d'audience

Service : Umami Cloud, offre Hobby ([../research.md](../research.md) R1). Le contrat ne dépend du service que par la fonction `track` : en changer ne touche que ce module et le chargement du script.

## Chargement

```html
<script defer src="https://cloud.umami.is/script.js"
        data-website-id="{analytics.websiteId}"
        data-domains="{nom d'hôte de siteUrl}"
        data-exclude-hash="true"
        data-do-not-track="true"></script>
```

- Rendu seulement si `analytics.websiteId` est déclaré dans `src/content/site.ts`.
- `data-domains` limite le comptage au domaine de production : prévisualisations, adresses propres à un déploiement et local ne comptent rien.
- Aucun cookie, aucun identifiant persistant posé par le site. Seule exception, volontaire et limitée au navigateur de Zobel : la clé `umami.disabled` qu'il pose lui-même pour s'exclure.

## Pages vues

Comptées par le traceur à chaque chargement et à chaque navigation interne, avec la provenance et les paramètres `utm_*` de l'adresse.

## Événements

| Nom | Quand | Propriétés |
|---|---|---|
| `projet-ouvert` | clic sur une carte, une entrée ou un titre de projet | `projet` (identifiant de fiche), `origine` |
| `cv-telecharge` | clic sur un bouton de téléchargement du CV | `origine` |
| `contact` | clic sur Contact, l'e-mail ou un profil social | `canal` (`email`, `github`, `linkedin`, `x`), `origine` |
| `lien-projet` | clic sur un lien de projet (démo, code, magasin…) | `projet`, `type` (type de lien de la fiche) |

**Valeurs de `origine`** : `accueil`, `projets`, `a-propos`, `projet`, `navigation`, `pied-de-page`.

Règles :

- Noms et propriétés typés dans un seul module ; un nom inconnu ne compile pas.
- Nom de 50 caractères au plus ; aucune propriété personnelle (pas d'adresse e-mail, pas de texte saisi, pas d'adresse IP).
- Un projet confidentiel n'envoie que son identifiant de fiche, déjà public dans son adresse.
- `track` n'empêche ni ne retarde jamais la navigation ; si le script est absent ou bloqué, elle ne fait rien et ne lève aucune erreur.
