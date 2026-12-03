# Décisions

Choix pris en autonomie (CLAUDE.md §10) : à chaque fois l'option la plus simple et réversible.

| Date | Décision | Raison | Comment revenir en arrière |
|---|---|---|---|
| 03/12/2026 | Payload 3.94.2 + Next.js 16.4.6 + React 19.2, à partir du modèle officiel `blank` | Dernières versions stables ; versions testées ensemble par Payload (Next 16.5 est compatible mais n'est pas encore celle du modèle). | Monter Next en suivant la plage `peerDependencies` de `@payloadcms/next`. |
| 03/12/2026 | Node 24 LTS (≥ 24.22.3), pnpm 10.34.9 épinglé via `packageManager` | Minimums exigés par Payload 3.94 ; pnpm 11+ n'est pas encore accepté par le modèle. | Changer `engines` et `packageManager`. |
| 03/12/2026 | Tailwind CSS 4, réservé au site public (`src/app/(frontend)`) | Le back-office Payload a ses propres styles ; on évite que la réinitialisation CSS de Tailwind ne les casse. | — |
| 03/12/2026 | Back-office en français uniquement (`i18n` Payload) | Le client et ses équipes l'utiliseront. | Ajouter des langues dans `payload.config.ts`. |
| 03/12/2026 | Base : schéma poussé automatiquement en dev, **migrations** en production, exécutées au démarrage (`prodMigrations`) | Pratique recommandée par Payload ; évite toute modification manuelle de la base sur le VPS. | — |
| 03/12/2026 | Deux bases dans le même Postgres : `sos_secours` (Docker) et `sos_secours_dev` (`pnpm dev`) | Payload interdit de mélanger schéma poussé et migrations sur une même base. | — |
| 03/12/2026 | PostgreSQL 17.7 | Version majeure stable et éprouvée. | Changer l'image dans `compose.yaml` (une montée de version majeure demande un dump et une restauration). |
| 03/12/2026 | Mailpit pour les e-mails de test, interface sur `/mail/` | Capture tous les e-mails, n'envoie rien à de vraies personnes (CLAUDE.md §0). | Remplacer `SMTP_HOST`/`SMTP_PORT` par un vrai fournisseur après le POC. |
| 03/12/2026 | Caddy : HTTPS automatique et **un seul mot de passe** (authentification HTTP basique) pour tout le POC (site, back-office, boîte de test) | Simple à transmettre au client ; protège aussi la boîte de test. | Retirer le bloc `basic_auth` du `Caddyfile` à la mise en ligne réelle. |
| 03/12/2026 | Non-indexation sur trois niveaux : en-tête `X-Robots-Tag` (Next et Caddy), balise `meta robots`, `robots.txt` qui bloque tout | Exigence du POC (§0). | Retirer les trois à la mise en ligne réelle. |
| 03/12/2026 | Serveur de dev sur le port **3200** | Sur le poste de développement, un autre projet occupe déjà les ports 3000 et 3100 à 3109. | `--port` dans les scripts `dev`/`devsafe`. |
| 03/12/2026 | Tests e2e (Playwright) exécutés sur deux profils : téléphone (Pixel 7) et ordinateur | Un lot n'est terminé qu'une fois vérifié sur mobile et sur ordinateur (§10). | — |
| 03/12/2026 | Polices système provisoires | Le choix des polices (serif + sans-serif, auto-hébergées) est fait au lot 2 avec les deux directions de design. | — |
