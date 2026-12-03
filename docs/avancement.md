# Avancement

Échéance du POC : **17/12/2026**. Déploiement : **VPS pas encore disponible** (tout est livré et vérifié en local ; `make deploy` est prêt).

## Plan du POC (03/12/2026)

Ordre imposé : d'abord les écrans qui convaincront (design system, accueil, fiche formation).

| Lot | Contenu | Statut |
|---|---|---|
| 1 | Socle, Docker, page vide | Fait (03/12) |
| 2 | Modèles Payload (`Course`, `Session`, `Registration`, `Evaluation`, `Product`, `QuoteRequest`, `Reference`, `Sector`, messages de contact) et seed de démonstration | En cours |
| 3 | Design system (typographie, couleurs, composants), en-tête et pied de page, accueil en **2 directions** (A « Maison » retenue, B « Institution » conservée sur `/directions/b`), fiche formation complète (champs Qualiopi, sessions, note) | À faire |
| 4 | Catalogue filtrable, sur mesure (démarche + Pack), secteurs Luxe et BTP, références, qualité, pages légales | À faire |
| 5 | Formulaires : devis, inscription, contact (validation serveur, confirmation, e-mail dans Mailpit) ; boutique, fiches produit, panier de devis | À faire |
| 6 | Évaluation par lien unique (usage unique), notes calculées automatiquement, dashboard protégé (statuts, remplissage, satisfaction, export CSV, envoi des évaluations) | À faire |
| 7 | `Makefile`, test e2e du scénario de démo, captures mobile et ordinateur, `docs/demo.md`, relecture critique côté client | À faire |

Après chaque lot : typecheck, lint, tests, contrôle visuel sur mobile et ordinateur, mise à jour de ce fichier. Redéploiement dès que le VPS existe.

---

## Lot 1 : socle, Docker, déploiement vide — 03/12/2026

**Statut : terminé en local. Mise en ligne bloquée (pas de VPS).**

### Fait
- Projet Next.js 16 + Payload 3 + PostgreSQL + Tailwind 4 (TypeScript), à partir du modèle officiel Payload.
- Back-office Payload en français sur `/admin`.
- Page d'accueil provisoire et bandeau obligatoire « Prototype · Données de démonstration ».
- Non-indexation : `X-Robots-Tag`, `meta robots`, `robots.txt`.
- Docker Compose : app (image de production autonome, `/healthz`), PostgreSQL 17, Mailpit, Caddy (HTTPS automatique, mot de passe unique).
- Migrations appliquées au démarrage en production ; base séparée pour le développement.
- Seed rejouable ; tests Vitest et Playwright (téléphone + ordinateur).

### Blocages
- **VPS** et sous-domaine de test : à fournir (service payant, CLAUDE.md §10).
- **Logo vectoriel et photos** : dossier `assets/` absent. Logo composé en texte, emplacements « Photo à fournir ».
