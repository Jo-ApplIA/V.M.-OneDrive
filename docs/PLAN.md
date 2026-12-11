# Plan du projet V.M.-OneDrive

## Vision
Une application .exe portable : au lancement, on entre un code secret choisi a la creation,
on connecte son OneDrive, et tout l'etat de la "machine" (fichiers, apps, reglages) vit dans
un dossier OneDrive (ex: /VM/). Sur n'importe quel PC Windows, on relance le .exe et on
retrouve sa machine.

## Ce qui est possible (et ce qui ne l'est pas)
- PAS un vrai OS qui remplace Windows : OneDrive ne stocke qu'un espace disque, il n'execute rien.
- PAS d'execution d'exe Windows arbitraires : on lance des apps integrees et des scripts.
- OUI : un bureau virtuel complet (fenetres, terminal, editeur, navigateur integre avec
  telechargement vers le disque OneDrive), persistant dans le cloud.

## Architecture
- app/index.html : mini-OS web (single page, fonctionne aussi dans le navigateur / mobile)
- app/js/onedrive.js : auth Microsoft (MSAL) + lecture/ecriture fichiers via Microsoft Graph
- electron/main.js + package.json : wrapper Electron pour produire le .exe portable
- Le "code secret" est un verrou local (hash stocke dans OneDrive, jamais en clair)

## Roadmap
- [x] Etape 0 : plan + squelette du depot
- [x] Etape 1 : prototype bureau (fenetres, terminal, editeur, explorateur, navigateur)
- [x] Etape 2 : connecteur OneDrive (MSAL + Graph, mode local si non connecte)
- [ ] Etape 3 : persistance complete de l'etat dans /VM/
- [ ] Etape 4 : systeme de fenetres avance (resize, minimise, multi-fenetres)
- [ ] Etape 5 : navigateur integre avec telechargement vers le disque
- [ ] Etape 6 : packaging .exe portable + ecran de demarrage
- [ ] Etape 7 : chiffrement local du disque avec le code secret

## Securite
- Aucun secret en dur : client_id Microsoft Azure AD a configurer (variables d'environnement / config).
- Le code secret n'est jamais stocke en clair (SHA-256).
- Les jetons OAuth restent en memoire, jamais ecrits dans OneDrive.
