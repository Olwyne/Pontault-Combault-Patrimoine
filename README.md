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
See [Configuration Reference](https://cli.vuejs.org/config/).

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
indirectes : `@grpc/grpc-js` (via `firebase` 13) et l'outillage de Vue CLI 5
(`webpack-dev-server` 6, `workbox` 7, `postcss`, `serialize-javascript`,
`cross-spawn`, `uuid`, `glob`). `webpack-dev-server` 6 exige **Node ≥ 22.15**.
Les failles restantes (low/moderate) viennent toutes de Vue 2, en fin de vie :
aucun correctif sans migration vers Vue 3.

Avant de pousser, même vérification en local :

```bash
npm ci && npm run lint -- --no-fix && npm run build && npm audit --omit=dev --audit-level=high
```

## Déploiement

`.github/workflows/deploy.yml` se lance à la main (onglet Actions, « Deploy »)
ou en poussant un tag `v*` :

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Il relance toute la CI puis récupère `dist/` dans un job rattaché à
l'environnement GitHub `production` (relecteurs obligatoires configurables dans
Settings > Environments).

**L'hébergeur n'est pas encore choisi** : le job s'arrête sur un avertissement
et `dist/` reste téléchargeable dans l'artefact du run. Pour brancher la
publication, décommenter dans `deploy.yml` l'exemple qui correspond
(Firebase Hosting ou rsync par SSH) et ajouter les secrets qu'il demande
dans Settings > Secrets and variables > Actions.
