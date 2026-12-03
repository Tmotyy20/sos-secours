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
| 03/12/2026 | PostgreSQL 17.7 | Version majeure stable et éprouvée. | Changer l’image dans `docker-compose.yml` (une montée de version majeure demande un dump et une restauration). |
| 03/12/2026 | Mailpit pour les e-mails de test, interface sur `/mail/` | Capture tous les e-mails, n'envoie rien à de vraies personnes (CLAUDE.md §0). | Remplacer `SMTP_HOST`/`SMTP_PORT` par un vrai fournisseur après le POC. |
| 03/12/2026 | Caddy : HTTPS automatique et **un seul mot de passe** (authentification HTTP basique) pour tout le POC (site, back-office, boîte de test) | Simple à transmettre au client ; protège aussi la boîte de test. | Retirer le bloc `basic_auth` du `Caddyfile` à la mise en ligne réelle. |
| 03/12/2026 | Non-indexation sur trois niveaux : en-tête `X-Robots-Tag` (Next et Caddy), balise `meta robots`, `robots.txt` qui bloque tout | Exigence du POC (§0). | Retirer les trois à la mise en ligne réelle. |
| 03/12/2026 | Serveur de dev sur le port **3200** | Sur le poste de développement, un autre projet occupe déjà les ports 3000 et 3100 à 3109. | `--port` dans les scripts `dev`/`devsafe`. |
| 03/12/2026 | Tests e2e (Playwright) exécutés sur deux profils : téléphone (Pixel 7) et ordinateur | Un lot n'est terminé qu'une fois vérifié sur mobile et sur ordinateur (§10). | — |
| 03/12/2026 | Polices auto-hébergées (`@fontsource-variable`) : Cormorant Garamond (titres), Inter (texte) ; Newsreader pour la direction B ; chiffres alignés (`lining-nums`) | Serif élégante + sans-serif très lisible (§5), sans appel à Google Fonts (RGPD). Les chiffres « anciens » de Cormorant rendaient « B0 » illisible. | Changer les imports dans `(frontend)/layout.tsx` et les jetons de `styles.css`. |
| 03/12/2026 | Direction A « Maison » retenue pour l'accueil ; direction B « Institution » conservée sur `/directions/b` | A sert mieux la cible luxe (priorité n° 1) ; B reste présentable au client. | Échanger le contenu de `page.tsx` et `directions/b/page.tsx`. |
| 03/12/2026 | Logo composé en texte, emplacements « Photo à fournir » | Dossier `assets/` absent ; aucune image empruntée à des tiers. | Remplacer `Logo.tsx` et `PhotoSlot` par les fichiers du client. |
| 03/12/2026 | Notes calculées à la lecture depuis les évaluations, sur **12 mois glissants**, publiées à partir de **5 réponses** ; taux de réponse = réponses / liens envoyés | Aucune saisie manuelle possible (§6), période et base toujours affichées. | Constantes dans `src/lib/ratings.ts`. |
| 03/12/2026 | Réussite et accomplissement saisis par session réalisée (présents, ayant terminé, évalués, reçus) | Seule source fiable sans Hop3team ; calcul affiché sur `/qualite#methode`. | Brancher sur l'outil retenu pour les émargements. |
| 03/12/2026 | Lien d'évaluation : jeton aléatoire par participant, usage unique garanti par une mise à jour atomique (`token` + statut `pending`) | Pas de compte stagiaire ; un lien rejoué ne compte pas deux fois. | — |
| 03/12/2026 | Envoi des liens d'évaluation déclenché depuis le dashboard (bouton par session réalisée) | Plus simple et démontrable qu'une tâche planifiée. | Ajouter une tâche planifiée Payload (`jobs`) en fin de session. |
| 03/12/2026 | Panier de devis stocké dans le navigateur (`localStorage`), aucun paiement | §6 boutique V1 ; rien n'est transmis avant l'envoi de la demande. | Ajouter un paiement seulement sur demande du client. |
| 03/12/2026 | Dashboard sur `/dashboard`, accès par la session du back-office Payload ; MFA après le POC | Un seul compte, une seule connexion ; exports CSV protégés de la même façon. | — |
| 03/12/2026 | CSV : séparateur `;`, BOM UTF-8, neutralisation des formules (`=`, `+`, `-`, `@`) | Ouverture directe dans Excel en français ; pas d'injection de formule. | `src/lib/dashboard.ts`. |
| 03/12/2026 | Pages légales sur `/informations/[slug]`, structure complète, faits repris du site actuel, le reste en `[À CONFIRMER CLIENT]` | §4 pied de page et §8 ; à valider par le client ou son conseil. | — |
| 03/12/2026 | Références rattachées à un secteur seulement quand c'est vraisemblable ; jamais présentées comme clientes d'une formation précise | Ne rien inventer ; rattachement à confirmer (questions-client n° 20). | Champ `sectors` dans le back-office. |
| 03/12/2026 | Carte OpenStreetMap chargée seulement après un clic | Pas de cookie ni de requête tierce sans action (§4 contact). | — |
| 03/12/2026 | Validation côté serveur (Zod) de tous les formulaires, champ piège anti-robot, sans CAPTCHA | §7 ; pas de service tiers pour le POC. | Ajouter un CAPTCHA respectueux (ex. Friendly Captcha) à la mise en ligne réelle. |
| 03/12/2026 | Pages rendues dynamiquement (`force-dynamic`), aucune donnée lue au build | Les données changent à chaque démo ; l'image Docker se construit sans base. | Mettre en cache par page si la charge l'exige. |
| 03/12/2026 | Seed déterministe (générateur pseudo-aléatoire à graine fixe), personnes et entreprises fictives en `@exemple.test` et « (fictif) » | Démo rejouable à l'identique ; aucune donnée personnelle réelle. | `make seed`. |
| 03/12/2026 | `make deploy` par `rsync` + `docker compose` sur le VPS, `.env` créé à la main sur le serveur | Pas de registre d'images ni de CI à payer pour le POC ; aucun secret ne transite. | Passer à une CI qui construit et pousse l'image. |
