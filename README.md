# Hôpital d’Enfants de Rabat : projet de site public

Prototype **non officiel**, en attente de validation par la direction (GST-RSK). Site statique, français et arabe, sans formulaire ni cookie. Seule une mesure d'audience anonyme est envoyée (voir plus bas).

- Contenu modifiable : Google Sheet « Contenu du site HER » (identifiant dans `source/feuille.json`). Relu chaque heure par `.github/workflows/publier.yml`.
- Publier tout de suite : onglet Actions > Publier le site > Run workflow.
- Signes d'alerte et numéros d'urgence : `source/contenu.mjs`, volontairement hors de la feuille. Autres pages : `source/build.mjs`.
- Démarches pas à pas : `source/demarches.mjs`. Ajouts du 1er janvier 2027 : `source/demarches-plus.mjs` (les fiches `prive:1` ne sont pas publiées). Modèles PDF bilingues : `source/modeles.py`, dossier `documents/`.
- `source/donnees.json` est une copie de secours. Si la feuille est illisible, la dernière version en ligne est conservée.
- Pages doit être réglé sur la source « GitHub Actions ».
- Avant toute mise en ligne officielle : faire valider les textes médicaux, confirmer les mentions « À confirmer », puis retirer le bandeau et la balise `noindex`.

Ne jamais ajouter ici de données de patients, de coordonnées personnelles d'agents ou de plans techniques.
Polices : Baloo Bhaijaan 2 et Readex Pro (licence OFL, dans `assets/fonts`).

## Choix de la langue et premiers gestes

- À la première visite de l'accueil, un écran propose العربية ou Français (`assets/langue.js`). Le choix reste dans le navigateur ; les liens de l'en-tête le changent.
- `source/gestes.mjs` contient les premiers gestes (étouffement, brûlure, saignement). Textes hors du Google Sheet, **à faire valider par un pédiatre**.
- L'ancienne page `hospitalisation.html` redirige vers `demarches.html#admission`.

## Signes d'alerte et premiers gestes

`source/contenu.mjs` (44 signes) et `source/gestes.mjs` (25 gestes) portent, pour chaque texte, sa source et la spécialité qui doit le valider. Ces textes ne sont **pas encore validés**. Après la relecture des pédiatres, reporter leurs corrections dans ces deux fichiers.

## Plan patient

`source/plan.mjs` dessine le plan du site. `python3 source/plan-pdf.py` refait la version à imprimer, `documents/plan-patient.pdf` (A3, lisible en A4).

## Statistiques

Fin de `assets/site.js` : envoi anonyme vers le workflow n8n « Statistiques site HER » (adresse dans `source/build.mjs`, constante `STATS`). Les libellés viennent de `assets/libelles.json`, écrit par la construction. Ne jamais envoyer de texte libre, d'adresse IP ou d'identifiant.
