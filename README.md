# SOS SECOURS (POC)

Refonte du site de SOS SECOURS. Cadre, règles et périmètre : [CLAUDE.md](CLAUDE.md).

**Stack** : Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Payload CMS 3 (back-office intégré) · PostgreSQL 17 · Docker Compose (app, base, Mailpit, Caddy).

## Prérequis

- Node 24 (≥ 24.22.3) ; pnpm est fourni par Corepack (`corepack enable`).
- Docker avec Docker Compose.

## Démarrage

```bash
cp .env.example .env   # puis remplacer chaque « change-me » (voir les commentaires)
make install
```

`make help` liste les tâches :

| Commande | Effet |
|---|---|
| `make dev` | Base + Mailpit dans Docker, puis serveur de dev sur http://localhost:3200 (rechargement à chaud) |
| `make seed` | Recrée toutes les données de démonstration (base de dev) |
| `make test` | Typecheck, lint, tests d'intégration, tests e2e (téléphone + ordinateur, dont le scénario de démo) |
| `make up` | Pile complète comme en production, derrière Caddy : http://localhost:8080 |
| `make seed-docker` | Recrée les données de démonstration de la pile Docker |
| `make captures` | Captures mobile et ordinateur de chaque page dans `docs/captures/` (serveur de dev lancé) |
| `make deploy` | Déploie sur le VPS (`VPS_HOST=utilisateur@hôte make deploy`) |

En développement :
- site : http://localhost:3200 ; back-office : `/admin` ; dashboard : `/dashboard` ;
- e-mails capturés : http://localhost:8025/mail/.

Avec `make up`, tout passe par Caddy sur http://localhost:8080 (site, back-office, `/mail/`), protégé par `BASIC_AUTH_USER` et le mot de passe dont le hash est dans `.env`. Les migrations s'appliquent au démarrage de l'app.

Compte back-office : `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` de `.env`. Scénario de démonstration pas à pas : [docs/demo.md](docs/demo.md).

## Base de données

Après toute modification d'une collection Payload :

```bash
corepack pnpm payload migrate:create <nom>   # à committer avec le changement
corepack pnpm generate:types
```

## Tests

```bash
make test
# Contre la pile Docker (via Caddy) :
set -a; . ./.env; set +a
E2E_BASE_URL=http://localhost:8080 corepack pnpm exec playwright test
# Scénario de démo contre une pile reseedée (il consomme le lien d'évaluation) :
E2E_DEMO=1 E2E_BASE_URL=http://localhost:8080 corepack pnpm exec playwright test tests/e2e/demo.e2e.spec.ts --project=desktop
```

## Déploiement sur le VPS

Aucun VPS n'est encore disponible (service payant : décision du client).

1. Sur le VPS (UE) : installer Docker, créer `/opt/sos-secours/.env` avec des secrets neufs (`openssl rand -hex 32`, nouveau hash Caddy), `SITE_ADDRESS=poc.exemple.fr`, `SERVER_URL=https://poc.exemple.fr`, `HTTP_PORT=80`, `HTTPS_PORT=443`.
2. Pointer le sous-domaine de test vers le VPS (ne pas toucher aux enregistrements MX).
3. Depuis le poste : `VPS_HOST=utilisateur@hôte make deploy`, puis `VPS_HOST=… make deploy-seed`. Caddy obtient le certificat HTTPS seul.

Le `.env` ne quitte jamais le serveur : `make deploy` l'exclut de la copie.

## Documentation

- [docs/demo.md](docs/demo.md) : scénario de démonstration
- [docs/avancement.md](docs/avancement.md) : état des lots
- [docs/captures/](docs/captures/) : captures mobile et ordinateur
- [docs/decisions.md](docs/decisions.md) : choix techniques
- [docs/questions-client.md](docs/questions-client.md) : informations attendues du client
