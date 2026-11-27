# TournoiTerrain

Application élève (PWA) du portail **Mes apps EPS**, compagnon de [CreaTournoi](https://github.com/VinzToc/CreaTournoi).

## Rôle
L'élève **gestionnaire de la poule** scanne le QR de son terrain affiché par le prof et fait vivre le tournoi sur place :
- match à jouer maintenant, arbitre désigné (modifiable), matchs suivants
- tableau de marque tactile (+1 / −1 / annuler), chronomètre
- grille d'observation par joueur (critères choisis par le prof)
- classement de la poule calculé en direct
- QR « résultats » à montrer au prof, resynchronisation par nouveau scan

Fonctionne hors ligne : aucune donnée ne transite par un serveur, tout passe par QR code (ou code texte en secours).

## Mise en ligne
Fichiers statiques. Activer GitHub Pages (Settings → Pages → branche `main`, dossier `/`) : l'app sera servie à `https://vinztoc.github.io/TournoiTerrain/`, adresse utilisée par CreaTournoi.

## Bibliothèques incluses
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 (MIT)
- [jsQR](https://github.com/cozmo/jsQR) 1.4.0 (Apache-2.0)
