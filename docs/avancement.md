# Avancement

Échéance du POC : **17/12/2026**.

## Lot 1 : socle, Docker, déploiement vide — 03/12/2026

**Statut : terminé en local. Mise en ligne bloquée (pas de VPS).**

### Fait
- Projet Next.js 16 + Payload 3 + PostgreSQL + Tailwind 4 (TypeScript), à partir du modèle officiel Payload.
- Back-office Payload en français sur `/admin`.
- Page d'accueil provisoire avec les couleurs de base (ivoire, anthracite, rouge profond) et le bandeau obligatoire « Prototype · Données de démonstration ».
- Non-indexation : `X-Robots-Tag`, `meta robots`, `robots.txt`.
- Docker Compose : app (image de production autonome, utilisateur non root, vérification de santé `/healthz`), PostgreSQL 17, Mailpit (e-mails capturés, rien n'est envoyé), Caddy (HTTPS automatique, mot de passe unique pour tout le POC, y compris la boîte de test).
- Migrations Payload appliquées automatiquement au démarrage en production ; base séparée pour le développement.
- Script `seed` (compte back-office) rejouable sans doublon.
- Tests : intégration (Vitest) et bout en bout (Playwright) sur téléphone et ordinateur, en dev et derrière Caddy.

### Vérifié
- `typecheck`, `lint`, build Docker de production : OK.
- Tests : 2/2 intégration, 12/12 e2e en dev, 8/8 e2e via Caddy.
- Sans mot de passe : 401. Avec : site, `/admin` et `/mail/` répondent.
- Un e-mail (réinitialisation de mot de passe) est bien capturé par Mailpit.
- Rendu contrôlé sur téléphone (Pixel 7) et ordinateur (1440 px), sans défilement horizontal.
- Règle des 3 clics : sans objet (une seule page).

### Reste
- Mise en ligne sur le VPS (voir README, section Déploiement).

### Blocages
- **VPS** : service payant, à commander par le client ou après accord (CLAUDE.md §10). Il faut aussi un nom de domaine (ou sous-domaine) de test qui pointe vers le VPS.
- **Logo vectoriel** : nécessaire au lot 2 (voir `questions-client.md`, question 6).

## Lot 2 : design, 2 variantes de l'accueil — à venir
