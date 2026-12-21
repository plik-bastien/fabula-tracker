# Fabula Mobile · Fiche de personnage

Application web en français pour suivre un personnage de **Fabula Ultima** sur téléphone ou ordinateur. L’interface reprend une présentation inspirée du livre et peut être ajoutée à l’écran d’accueil.

La version actuelle est un **tracker de personnage** : elle suit les valeurs saisies pendant la partie. Elle ne contient pas de gestion complète des classes, compétences ou niveaux, ni de calcul automatique des maxima à partir d’une progression.

## Ce que l’on peut faire

- Suivre les PV, PM, points d’inventaire, points Fabula et zénits.
- Modifier les valeurs actuelles et les maxima de PV, PM et PI.
- Régler les dés de DEX, INT, PUI et VOL, puis activer ou retirer les états.
- Afficher les effets des états sur les dés et l’indication de Crise.
- Ajouter un nom et un avatar, avec une option de parallaxe verticale.
- Exporter et importer la fiche en JSON.

## Lancer sur son ordinateur

Il faut Node.js et npm. Une version récente de Node.js est conseillée, par exemple 22 ou supérieure.

Dans un terminal ouvert dans ce dossier :

```powershell
npm run build
node serve.mjs
```

Ouvrir ensuite **http://127.0.0.1:4173/**. Pour arrêter le serveur, faire **Ctrl + C** dans le terminal.

Le projet n’a actuellement aucune dépendance npm externe à installer. `npm run build` prépare les fichiers du site dans `dist/`. Le serveur local lit ce dossier ; il faut donc refaire la construction après une modification du code.

Ouvrir le site par HTTP avec le serveur local, plutôt que directement avec un double-clic sur `index.html`.

## Mettre en ligne par FTP

1. Exécuter `npm run build`.
2. Ouvrir le dossier `dist/`.
3. Envoyer **tout son contenu** dans le dossier web choisi sur l’hébergement.
4. Ouvrir l’adresse de ce dossier dans le navigateur, par exemple `https://votre-site.fr/fabula-mobile/`.

Les liens sont relatifs : le site peut être placé à la racine du domaine ou dans un sous-dossier.

Il s’agit d’un **site statique** : aucun PHP, compte, mot de passe, fichier de configuration serveur ou base de données n’est nécessaire. Les dossiers `src/` et les scripts de développement n’ont pas besoin d’être envoyés.

Utiliser HTTPS sur l’hébergement pour l’accès depuis un téléphone et les fonctions d’installation proposées par les navigateurs.

## Mettre à jour facilement

1. Par précaution, exporter la fiche depuis **Sauvegarde & transfert → Exporter**.
2. Modifier les fichiers dans `src/`.
3. Exécuter `npm run build`, puis `npm test`.
4. Remplacer les fichiers du site hébergé par le contenu complet de `dist/`, y compris les dossiers `assets/` et `icons/`.
5. Actualiser la page ; sur ordinateur, utiliser **Ctrl + F5** si l’ancienne présentation reste visible.

La construction ajoute une version aux adresses des scripts et des styles pour limiter les problèmes de cache. **Le dossier `dist/` est recréé à chaque construction** : modifier les sources dans `src/`, pas les fichiers générés.

Une mise à jour à la même adresse conserve normalement les données du navigateur. Changer de domaine, de port, de protocole ou de navigateur peut donner accès à un autre stockage : utiliser l’export puis l’import pour transférer sa fiche.

## Sauvegarde de la fiche

Les changements sont enregistrés automatiquement dans le stockage local du navigateur (`localStorage`, clé `fabula-tracker-v1`). **La fiche n’est pas sauvegardée en JSON sur le serveur et n’est pas synchronisée entre les appareils.**

Pour conserver une copie ou changer de téléphone :

1. Ouvrir **Sauvegarde & transfert**.
2. Cliquer sur **Exporter** pour télécharger `fabula-tracker.json`.
3. Sur l’autre appareil, ouvrir le site, choisir **Importer**, sélectionner le fichier et confirmer le remplacement des valeurs.

L’export comprend les ressources, leurs maxima, les attributs, les états, le nom, l’avatar et l’option de parallaxe. L’import reconnaît aussi certains anciens formats de cette application et les convertit vers le tracker actuel.

Effacer les données du navigateur efface la copie locale. Si l’enregistrement est indisponible, l’interface invite à exporter les valeurs.

## Utilisation pendant une partie

Toucher une ressource pour ouvrir sa fenêtre de modification. Les boutons **−** et **+** ajustent la valeur avec le pas choisi ; **Appliquer** valide. Les maxima de PV, PM et PI disposent de leur propre commande.

Toucher un attribut pour choisir son dé de base. Les états se basculent directement depuis la fiche et modifient l’affichage des dés concernés. Le nom et l’avatar se modifient depuis le bandeau du personnage.

Les valeurs initiales sont des valeurs de départ de l’application : les adapter à son personnage et à sa table.

## Ajouter à l’écran d’accueil

Le bouton **Installer** en bas de page propose l’installation quand le navigateur le permet, ou affiche les instructions adaptées à l’appareil.

- **iPhone / iPad** : ouvrir dans Safari, puis **Partager → Sur l’écran d’accueil**.
- **Android** : ouvrir le menu du navigateur, puis choisir l’installation ou l’ajout à l’écran d’accueil.

L’ajout à l’écran d’accueil ne crée pas de sauvegarde distante. Aucun service worker n’est fourni dans la version actuelle : le fonctionnement hors connexion n’est pas garanti.

## Organisation du code

| Fichier ou dossier | Rôle |
| --- | --- |
| `src/index.html` | Structure de la fiche et fenêtres de modification |
| `src/tracker.js` | Interface, interactions, sauvegarde locale, export et import |
| `src/tracker-core.js` | Données du tracker, validation, migration et calculs de suivi |
| `src/avatar.js` | Avatar, nom du personnage et parallaxe |
| `src/install.js` | Installation et aide à l’ajout sur l’écran d’accueil |
| `src/splash.js` | Écran de chargement |
| `src/tracker.css` | Mise en page et styles du tracker |
| `src/book-theme.css`, `src/book-dark.css` | Présentation inspirée du livre et thème sombre |
| `src/manifest.webmanifest`, `src/icons/` | Informations et icônes de l’application installée |
| `src/assets/` | Images de l’application |
| `build.mjs` | Construction de `dist/` et version des ressources |
| `serve.mjs` | Serveur de prévisualisation local sur le port 4173 |
| `dist/` | Site généré, prêt à transférer par FTP |

## Vérifications

```powershell
npm run build
npm test
```

`npm test` lance les contrôles du tracker, de l’avatar, des attributs et de l’installation. Ils lisent les fichiers de `dist/` : construire le site avant de les lancer.

Les fichiers `checks.mjs`, `progression-checks.mjs` et `ui-checks.mjs` ne font pas partie de cette commande ; ils concernent l’ancienne interface de création et de progression. Ils ne constituent pas les vérifications de référence du tracker actuel.

Outil personnel non officiel pour Fabula Ultima.
