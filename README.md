# decouvrir-pontault-combault

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Vite Configuration Reference](https://vite.dev/config/).

## Lancer en local (Docker)

Le `docker-compose.yml` (application + site/backoffice + émulateurs Firebase) est dans le dépôt
`Backoffice-Pontault-Combault-Patrimoine`, à cloner à côté de celui-ci. Voir son README.
Application : http://localhost:8181

## Intégration continue (GitHub Actions)

`.github/workflows/ci.yml` tourne à chaque push sur `master` / `remise-en-etat`,
sur chaque pull request et chaque lundi (pour l'audit) :

| Job | Commande | Bloquant |
|---|---|---|
| lint | `npm run lint -- --no-fix` | oui (erreurs ; les avertissements de style restent affichés) |
| build | `npm run build`, `dist/` gardé 14 jours en artefact | oui |
| audit | `npm audit --omit=dev --audit-level=high` | oui |
| | `npm audit --audit-level=high` (outillage de build inclus) | oui |
| | `npm audit signatures` | oui |

Pas de tests unitaires pour l'instant : le build sert de test de fumée.
Dependabot (`.github/dependabot.yml`) propose les mises à jour npm chaque semaine.

`overrides` dans `package.json` force des versions corrigées de dépendances
indirectes : `@grpc/grpc-js` (via `firebase` 13) et `glob` (via `workbox-build`,
utilisé par `vite-plugin-pwa`). Node ≥ 22.15 requis.

Avant de pousser, même vérification en local :

```bash
npm ci && npm run lint -- --no-fix && npm run build && npm audit --omit=dev --audit-level=high
```

## Déploiement

Hébergement : formule « Perso » d'OVH, par SFTP.
`.github/workflows/deploy.yml` se lance à la main (onglet Actions, « Deploy »)
ou en poussant un tag `v*` :

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Il relance toute la CI, puis envoie `dist/` par SFTP (`index.html` et
`service-worker.js` en dernier). Rien n'est supprimé sur le serveur.

À créer dans Settings > Secrets and variables > Actions : secrets `SFTP_HOST`,
`SFTP_USER`, `SFTP_PASSWORD`, variable `SFTP_REMOTE_DIR`. L'application doit
être à la **racine** de son propre sous-domaine (le manifest a
`start_url: "/"`) : `SFTP_REMOTE_DIR` est le dossier racine de ce sous-domaine
chez OVH. Détail des secrets et de la sauvegarde dans le README du dépôt
`Backoffice-Pontault-Combault-Patrimoine`.
