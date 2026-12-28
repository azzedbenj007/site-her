# Hôpital d’Enfants de Rabat : projet de site public

Prototype **non officiel**, en attente de validation par la direction (GST-RSK). Site statique, français et arabe, avec une page essentielle en amazighe, sans formulaire, cookie ni collecte de données.

- Contenu modifiable : Google Sheet « Contenu du site HER » (identifiant dans `source/feuille.json`). Relu chaque heure par `.github/workflows/publier.yml`.
- Publier tout de suite : onglet Actions > Publier le site > Run workflow.
- Signes d'alerte et numéros d'urgence : `source/contenu.mjs`, volontairement hors de la feuille. Autres pages : `source/build.mjs`.
- Démarches pas à pas : `source/demarches.mjs`. Modèles PDF : `source/modeles.py`, dossier `documents/`.
- `source/donnees.json` est une copie de secours. Si la feuille est illisible, la dernière version en ligne est conservée.
- Pages doit être réglé sur la source « GitHub Actions ».
- Avant toute mise en ligne officielle : faire valider les textes médicaux, confirmer les mentions « À confirmer », puis retirer le bandeau et la balise `noindex`.

Ne jamais ajouter ici de données de patients, de coordonnées personnelles d'agents ou de plans techniques.
Polices : Baloo Bhaijaan 2, Readex Pro et Noto Sans Tifinagh (licence OFL, dans `assets/fonts`).

## Choix de la langue et premiers gestes

- À la première visite de l'accueil, un écran propose العربية, ⵜⴰⵎⴰⵣⵉⵖⵜ ou Français (`assets/langue.js`). Le choix reste dans le navigateur ; les liens de l'en-tête le changent.
- `source/gestes.mjs` contient les premiers gestes (étouffement, brûlure, saignement). Textes hors du Google Sheet, **à faire valider par un pédiatre**.
- L'ancienne page `hospitalisation.html` redirige vers `demarches.html#admission`.

## Messages audio en amazighe

Déposer les enregistrements dans `assets/audio/` avec un nom de la forme `parler-message.mp3` (ou `.m4a`), puis publier. Le bouton apparaît tout seul sur la page amazighe.

- Parlers : `tachelhit`, `tamazight`, `tarifit`. Messages : `urgence`, `loin`, `signes`, `route`, `papiers`, `arrivee`.
- `signes` ne doit être enregistré qu'après validation du texte par un pédiatre.
- Ce dépôt est public : retirer les métadonnées (lieu, appareil) des fichiers avant de les déposer, et obtenir l'accord écrit de la personne qui parle.

## Titres de la page amazighe

La page `zgh/` affiche ses titres en arabe et en français. Pour ajouter le tifinagh, créer dans l'onglet « Amazighe » une ligne avec l'une de ces clés : `signes`, `gestes`, `papiers`, `venir`. Les lignes `signe_01`, `signe_02`… ne sont jamais publiées depuis la feuille : elles attendent une relecture par un traducteur et un pédiatre.
