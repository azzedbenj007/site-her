# Hôpital des Enfants de Rabat : projet de site public

Prototype **non officiel**, en attente de validation par la direction (GST-RSK). Site statique, français et arabe, sans formulaire, cookie ni collecte de données.

- Textes : `source/contenu.mjs` (services, urgences, questions, actualités) et `source/build.mjs` (autres pages).
- Régénérer les pages : `node source/build.mjs` (aucune dépendance).
- Avant toute mise en ligne officielle : faire valider les textes médicaux, confirmer les mentions « À confirmer », puis retirer le bandeau et la balise `noindex`.

Ne jamais ajouter ici de données de patients, de coordonnées personnelles d'agents ou de plans techniques.
Polices : Baloo Bhaijaan 2 et Readex Pro (licence OFL, dans `assets/fonts`).
