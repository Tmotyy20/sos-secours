# SOS SECOURS (POC)

Refonte du site de SOS SECOURS. Cadre, règles et périmètre : [CLAUDE.md](CLAUDE.md).

**Stack** : Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Payload CMS 3 (back-office intégré) · PostgreSQL 17 · Docker Compose (app, base, Mailpit, Caddy).

## Prérequis

- Node 24 (≥ 24.22.3) ; pnpm est fourni par Corepack (`corepack enable`).
- Docker avec Docker Compose.

## Démarrage

```bash
cp .env.example .env   # puis remplacer chaque « change-me » (voir les commentaires)
pnpm install
```

### Développement (rechargement à chaud)

```bash
docker compose up -d db mailpit   # base + boîte de test
pnpm dev                          # http://localhost:3100
```

- Site : http://localhost:3100 · Back-office : http://localhost:3100/admin
- E-mails capturés : http://localhost:8025/mail/
- La base `sos_secours_dev` reçoit le schéma automatiquement.

### Pile complète (comme en production)

```bash
docker compose up -d --build
docker compose run --rm seed      # compte back-office (SEED_ADMIN_*)
```

Tout passe par Caddy sur http://localhost:8080, protégé par `BASIC_AUTH_USER` / mot de passe :
site, back-office (`/admin`), boîte de test (`/mail/`). Les migrations s'appliquent au démarrage de l'app.

## Base de données

Après toute modification d'une collection Payload :

```bash
pnpm payload migrate:create <nom>   # à committer avec le changement
pnpm generate:types
```

## Tests

```bash
pnpm test:int     # Vitest, nécessite la base
pnpm test:e2e     # Playwright, profils téléphone + ordinateur, lance pnpm dev
E2E_BASE_URL=http://localhost:8080 pnpm exec playwright test tests/e2e/frontend.e2e.spec.ts   # via Caddy
pnpm typecheck && pnpm lint
```

## Déploiement sur le VPS

1. Installer Docker, cloner le dépôt, créer `.env` avec des secrets neufs.
2. `SITE_ADDRESS=poc.exemple.fr` (nom de domaine pointant vers le VPS) et `SERVER_URL=https://poc.exemple.fr`, `HTTP_PORT=80`, `HTTPS_PORT=443`.
3. `docker compose up -d --build` puis `docker compose run --rm seed`. Caddy obtient le certificat HTTPS seul.

## Documentation

- [docs/avancement.md](docs/avancement.md) : état des lots
- [docs/decisions.md](docs/decisions.md) : choix techniques
- [docs/questions-client.md](docs/questions-client.md) : informations attendues du client
