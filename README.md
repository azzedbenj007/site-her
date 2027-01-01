# Hôpital d’Enfants de Rabat : projet de site public

Prototype **non officiel**, en attente de validation par la direction (GST-RSK). Site statique, français et arabe, sans formulaire ni cookie. Seule une mesure d'audience anonyme est envoyée (voir plus bas).

- Contenu modifiable : Google Sheet « Contenu du site HER » (identifiant dans `source/feuille.json`). Relu chaque heure par `.github/workflows/publier.yml`.
- Publier tout de suite : onglet Actions > Publier le site > Run workflow.
- Signes d'alerte : `contenu/signes/`, volontairement hors de la feuille. Autres pages : `source/build.mjs`.
- Démarches pas à pas : `contenu/demarches/` (`publie: false` = non affichée). Modèles PDF bilingues : `source/modeles.py`, dossier `documents/`.
- `source/donnees.json` est une copie de secours. Si la feuille est illisible, la dernière version en ligne est conservée.
- Pages doit être réglé sur la source « GitHub Actions ».
- Avant toute mise en ligne officielle : faire valider les textes médicaux, confirmer les mentions « À confirmer », puis retirer le bandeau et la balise `noindex`.

Ne jamais ajouter ici de données de patients, de coordonnées personnelles d'agents ou de plans techniques.
Polices : Baloo Bhaijaan 2 et Readex Pro (licence OFL, dans `assets/fonts`).

## Choix de la langue et premiers gestes

- À la première visite de l'accueil, un écran propose العربية ou Français (`assets/langue.js`). Le choix reste dans le navigateur ; les liens de l'en-tête le changent.
- `contenu/gestes/` contient les premiers gestes. Textes hors du Google Sheet, **à faire valider par un pédiatre**.
- L'ancienne page `hospitalisation.html` redirige vers `demarches.html#admission`.

## Signes d'alerte et premiers gestes

`contenu/signes/` (44 signes) et `contenu/gestes/` (25 gestes) portent, pour chaque texte, sa source, la spécialité qui doit le valider et son repère dans le Sheet de validation. Ces textes ne sont **pas encore validés**. Après la relecture des pédiatres, reporter leurs corrections avec les formulaires.

## Plan patient

`source/plan.mjs` dessine le plan du site. `python3 source/plan-pdf.py` refait la version à imprimer, `documents/plan-patient.pdf` (A3, lisible en A4).

## Statistiques

Fin de `assets/site.js` : envoi anonyme vers le workflow n8n « Statistiques site HER » (adresse dans `source/build.mjs`, constante `STATS`). Les libellés viennent de `assets/libelles.json`, écrit par la construction. Ne jamais envoyer de texte libre, d'adresse IP ou d'identifiant.

## Modifier les textes médicaux et les démarches

Les signes d’alerte, les premiers gestes et les démarches sont dans `contenu/` et se modifient avec des formulaires sur https://app.pagescms.org (connexion GitHub, accès au seul dépôt `site-her`). Les formulaires sont décrits dans `.pages.yml`.

- Chaque enregistrement relance la publication (environ 2 minutes).
- `source/textes.mjs` contrôle les textes avant la publication : français et arabe présents, mêmes nombres dans les deux langues, numéros d’appel connus, gestes vitaux présents. En cas d’erreur, le site en ligne ne change pas et la raison est écrite dans l’onglet Actions.
- Un nombre « 1 » ou « 2 » écrit en chiffre dans une langue et en lettres dans l’autre est accepté : à relire à la main.
- Si un texte validé change, remettre son état à « À valider ».
- Le dépôt est public : n’écrire aucun nom de personne.
- Contrôle à la main : `node source/controle.mjs`.

Les informations pratiques, services, questions et actualités restent dans le Google Sheet.
