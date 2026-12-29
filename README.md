# Atelier unifilaire

Application web installable qui fonctionne hors connexion : plan, schéma unifilaire, calculs électriques, climatisation, métré.

Avant-projet uniquement : les résultats sont à valider par une personne compétente, avec la norme en vigueur et les fiches des constructeurs.

## Installer
- iPad ou iPhone : ouvrir l'adresse dans Safari, puis Partager > Sur l'écran d'accueil.
- Android : ouvrir l'adresse dans Chrome, puis Installer.

Ouvrir l'application une première fois avec Internet. Elle fonctionne ensuite sans connexion.

## Mettre à jour
- Éléments : modifier `catalogue.json` et changer sa date `v`. Ce fichier est public : ne pas y mettre de prix confidentiels.
- Application : modifier `source/index.html`, puis lancer `python3 source/construire.py VERSION`.

Les projets et les prix restent sur l'appareil. Ils ne sont pas envoyés dans ce dépôt.

Licences des bibliothèques : `lib/LICENCES.txt`.
