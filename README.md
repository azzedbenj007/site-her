# Hôpital des Enfants de Rabat : projet de site public

Prototype **non officiel**, en attente de validation par la direction (GST-RSK). Site statique, français et arabe, sans formulaire, cookie ni collecte de données.

- Contenu modifiable : Google Sheet « Contenu du site HER » (identifiant dans `source/feuille.json`). Relu chaque heure par `.github/workflows/publier.yml`.
- Publier tout de suite : onglet Actions > Publier le site > Run workflow.
- Signes d'alerte et numéros d'urgence : `source/contenu.mjs`, volontairement hors de la feuille. Autres pages : `source/build.mjs`.
- `source/donnees.json` est une copie de secours. Si la feuille est illisible, la dernière version en ligne est conservée.
- Pages doit être réglé sur la source « GitHub Actions ».
- Avant toute mise en ligne officielle : faire valider les textes médicaux, confirmer les mentions « À confirmer », puis retirer le bandeau et la balise `noindex`.

Ne jamais ajouter ici de données de patients, de coordonnées personnelles d'agents ou de plans techniques.
Polices : Baloo Bhaijaan 2 et Readex Pro (licence OFL, dans `assets/fonts`).

## Assistant

`source/assistant.json` contient l'adresse du serveur (webhook n8n). Vide : l'assistant cherche seulement dans les pages, sans IA et sans rien envoyer.
La clé OpenRouter reste dans n8n. **Ne jamais écrire de clé dans ce dépôt.**
Échange attendu : `POST {"question","langue"}`, réponse `{"reponse"}`. Les questions de santé sont interceptées avant tout envoi.
