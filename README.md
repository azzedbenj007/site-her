# Hôpital d’Enfants de Rabat : projet de site public

Prototype **non officiel**, en attente de validation par la direction (GST-RSK). Site statique, français et arabe, sans formulaire, cookie ni collecte de données.

- Contenu modifiable : Google Sheet « Contenu du site HER » (identifiant dans `source/feuille.json`). Relu chaque heure par `.github/workflows/publier.yml`.
- Publier tout de suite : onglet Actions > Publier le site > Run workflow.
- Signes d'alerte et numéros d'urgence : `source/contenu.mjs`, volontairement hors de la feuille. Autres pages : `source/build.mjs`.
- Démarches pas à pas : `source/demarches.mjs`. Modèles PDF : `source/modeles.py`, dossier `documents/`.
- `source/donnees.json` est une copie de secours. Si la feuille est illisible, la dernière version en ligne est conservée.
- Pages doit être réglé sur la source « GitHub Actions ».
- Avant toute mise en ligne officielle : faire valider les textes médicaux, confirmer les mentions « À confirmer », puis retirer le bandeau et la balise `noindex`.

Ne jamais ajouter ici de données de patients, de coordonnées personnelles d'agents ou de plans techniques.
Polices : Baloo Bhaijaan 2 et Readex Pro (licence OFL, dans `assets/fonts`).

## Choix de la langue et premiers gestes

- À la première visite de l'accueil, un écran propose العربية ou Français (`assets/langue.js`). Le choix reste dans le navigateur ; les liens de l'en-tête le changent.
- `source/gestes.mjs` contient les premiers gestes (étouffement, brûlure, saignement). Textes hors du Google Sheet, **à faire valider par un pédiatre**.
- L'ancienne page `hospitalisation.html` redirige vers `demarches.html#admission`.

## Vidéos

`assets/videos/` : une vidéo par page (urgences, démarches, services) en français et en arabe, avec son image d'attente. Les textes viennent du site. Si un signe d'alerte ou une étape change sur le site, **la vidéo doit être refaite**. Sources de fabrication : `source/videos/`. Voix de synthèse libres : Piper siwis (français, CC-BY 4.0) et kareem (arabe ; licence des données à vérifier avant un usage officiel).
