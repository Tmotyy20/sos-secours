# Avancement

Échéance du POC : **17/12/2026**. Déploiement : **VPS pas encore disponible** (tout est livré et vérifié en local ; `make deploy` est prêt).

## Plan du POC (03/12/2026)

Ordre imposé : d'abord les écrans qui convaincront (design system, accueil, fiche formation).

| Lot | Contenu | Statut |
|---|---|---|
| 1 | Socle, Docker, page vide | Fait (03/12) |
| 2 | Modèles Payload (`Course`, `Session`, `Registration`, `Evaluation`, `Product`, `QuoteRequest`, `Reference`, `Sector`, messages de contact) et seed de démonstration | Fait (03/12) |
| 3 | Design system (typographie, couleurs, composants), en-tête et pied de page, accueil en **2 directions** (A « Maison » retenue, B « Institution » conservée sur `/directions/b`), fiche formation complète (champs Qualiopi, sessions, note) | Fait (03/12) |
| 4 | Catalogue filtrable, sur mesure (démarche + Pack), secteurs Luxe et BTP, références, qualité, pages légales | Fait (03/12) |
| 5 | Formulaires : devis, inscription, contact (validation serveur, confirmation, e-mail dans Mailpit) ; boutique, fiches produit, panier de devis | Fait (03/12) |
| 6 | Évaluation par lien unique (usage unique), notes calculées automatiquement, dashboard protégé (statuts, remplissage, satisfaction, export CSV, envoi des évaluations) | Fait (03/12) |
| 7 | `Makefile`, test e2e du scénario de démo, captures mobile et ordinateur, `docs/demo.md`, relecture critique côté client | Fait (03/12) |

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

---

## Lots 2 à 7 : POC complet en local — 03/12/2026

**Statut : terminé et vérifié en local (dev et pile Docker de production derrière Caddy). Mise en ligne bloquée (pas de VPS).**

### Fait
- **Données** : 10 formations de démonstration (champs Qualiopi obligatoires dans le CMS), 26 sessions, 129 évaluations, 31 inscriptions, 10 demandes de devis, 14 produits, 20 références, 2 secteurs. `make seed` recrée tout à l'identique.
- **Design** : système typographique (Cormorant Garamond + Inter, auto-hébergées), ivoire / anthracite / rouge profond ; accueil en 2 directions (A retenue, B sur `/directions/b`).
- **Pages** : accueil, catalogue filtrable (thème, secteur, modalité), fiche formation, inscription, sur mesure (démarche + Pack des 6 anciens services), secteurs Luxe et BTP, références (20 noms en texte), qualité (méthode de calcul, Qualiopi, handicap), boutique, fiche produit, panier de devis, devis, contact (carte après consentement), 6 pages légales.
- **Formulaires** : validation serveur, message de confirmation, e-mails visibles dans Mailpit (accusé au demandeur et notification à l'équipe).
- **Évaluations** : lien unique à usage unique, note recalculée automatiquement (12 mois glissants, seuil 5 réponses), envoi des liens depuis le dashboard.
- **Dashboard** protégé : devis et inscriptions par statut, type, formation et secteur ; remplissage ; satisfaction et résultats par formation ; 3 exports CSV.
- **Qualité** : 55 tests e2e (téléphone + ordinateur), dont le scénario de démo complet ; 50 tests passent aussi contre l'image de production via Caddy ; typecheck et lint propres. Captures des 18 pages dans `docs/captures/`.
- **Livrables** : `Makefile` (`dev`, `seed`, `test`, `up`, `deploy`, `captures`), README, `docs/demo.md`, décisions, questions client (28).

### Corrigé grâce aux tests et aux captures
- Secteur vide refusé à l'inscription (message en anglais) ; bouton « Devis » qui débordait sur téléphone ; message de remerciement d'évaluation remplacé par la page « déjà utilisé » ; boutique trop longue sur mobile (passage à 2 colonnes) ; coordonnées après le formulaire sur la page contact ; dates de demandes toutes identiques dans le dashboard.

### Blocages
- **VPS** (service payant : décision du client) et sous-domaine de test. `make deploy` est prêt.
- **Contenus client** : logo vectoriel, photos, catalogue réel, habilitations, mentions légales (voir `docs/questions-client.md`).

---

## Relecture critique, du point de vue du client

Ce qui devrait convaincre :
- Le site a l'allure d'une maison de formation haut de gamme et non d'un prestataire générique. La cible luxe s'y reconnaît.
- Le parcours complet fonctionne : fiche → inscription → e-mail → évaluation → note mise à jour → dashboard. La note n'est jamais saisie à la main, ce qui répond directement à l'exigence de « qualité mesurée ».
- Chaque fiche affiche les rubriques Qualiopi, et chaque indicateur sa période, sa base et sa méthode.

Ce qui affaiblit la démo aujourd'hui :
- **Aucune photo** : les emplacements « Photo à fournir » occupent beaucoup de place (accueil, boutique, secteurs). C'est le premier point à régler avant de présenter, même avec 5 ou 6 vraies photos de formation.
- **Logo en texte** : correct, mais ce n'est pas la marque du client.
- **Nombreux `[À CONFIRMER CLIENT]`** visibles (fiches, Pack, légal) : honnêtes, mais ils rappellent qu'il s'agit d'une maquette. On peut les présenter comme la liste de ce qu'on attend du client.
- **Références en texte seul**, sans logos (droit d'affichage non confirmé) : moins d'impact visuel.
- Les **pages secteurs** ne figurent pas dans le menu (2 clics depuis l'accueil) : c'est conforme au cahier des charges, mais le client pourrait vouloir un accès direct.

## Simulé, incomplet ou non vérifié (liste honnête)

**Simulé (données de démonstration)**
- Les 10 fiches formation : durées, tarifs, programmes et objectifs plausibles mais **non fournis par le client**. Seuls les intitulés SST, ARI, habilitation électrique, gestes de premiers secours et réalité virtuelle viennent du site actuel.
- Sessions, places, inscriptions, demandes de devis, évaluations, notes, taux de réussite : **tous fictifs**.
- Rattachement sectoriel de 7 références : proposé, non confirmé.
- E-mails : capturés par Mailpit, jamais envoyés.

**Incomplet**
- Pas de déploiement en ligne (pas de VPS) : le « lien en ligne privé » n'existe pas encore.
- Pas de MFA sur le dashboard (prévu après le POC) ; un seul rôle « équipe ».
- Pas de remplaçant Hop3team pour les conventions, convocations, émargements et attestations (hors périmètre).
- Pas de redirections, sitemap ni données structurées (hors périmètre POC).
- Pas de gestion des listes d'attente ni d'annulation d'inscription côté client.
- La saisie des résultats de session (présents, reçus) se fait dans le back-office, sans écran dédié.

**Non vérifié**
- Accessibilité : pas d'audit WCAG 2.1 AA outillé (structure, contrastes et clavier soignés, mais non mesurés).
- Pas de test de charge ; pas de test sur Safari / iOS réel (Chromium uniquement, profils téléphone émulés).
- Mise en ligne HTTPS réelle (certificat Caddy) : non testée sans domaine.
- Textes juridiques : non validés par un conseil.
- Le back-office Payload n'a été testé que sommairement (connexion, création d'utilisateur, liens depuis le dashboard).
