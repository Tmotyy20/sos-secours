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
| 03/12/2026 | Accueil refait selon `design.md` (direction C « Éditoriale ») : palette lin / sable, Fraunces + Inter, JetBrains Mono pour les repères pratiques. L'ancienne accueil A passe sur `/directions/a`, B reste sur `/directions/b` | Demande d'essai sur la seule page principale : palette et polices limitées à cette page (classe `.direction-c`), en-tête et pied de page inchangés. | Remettre le contenu de `directions/a/page.tsx` dans `page.tsx`. |
| 03/12/2026 | Écarts volontaires avec `design.md` : menu du CLAUDE.md conservé ; ni témoignages, ni chiffres (« 80 % de pratique », « mannequins connectés »), ni biographie inventés ; piliers et objectifs repris du site actuel ; entrées Luxe et BTP conservées | CLAUDE.md fait foi (§2 « N'invente rien », §1 cibles, §4 menu). | — |
| 03/12/2026 | **Test de design** : l'accueil suit strictement `design.md` (composition inspirée de casamomo.at : mot-symbole géant, manifeste qui s'allume mot à mot, grille décalée, blocs sombre / lin / terracotta / sauge, pied de page terracotta). En-tête et pied de page propres à l'accueil ; Plus Jakarta Sans, Fraunces, JetBrains Mono. **Hors CLAUDE.md à la demande de l'utilisateur** : menu du skill, témoignages d'exemple, « 80 % de mise en situation », zones d'intervention et texte de l'équipe non confirmés. La version précédente (C) est sur `/directions/c` | Voir le rendu fidèle au skill. Avant toute présentation, ces contenus devront être validés ou retirés. | Remettre le contenu de `directions/c/page.tsx` (ou `a`) dans `page.tsx` ; retirer le test de chemin `'/'` dans `Header.tsx` et `HideOnHome`. |

## 2026-12-03 — Animations de défilement de l'accueil (test design)

- Moteur maison `ScrollFx` (aucune dépendance) : il pose une variable CSS `--p` (0 → 1) sur chaque élément `data-fx`, lissée à chaque image ; le CSS en déduit zooms, glissements et parallaxe. Le défilement natif n'est pas détourné.
- Effets inspirés de casamomo.at : héros qui zoome et s'efface sous la section suivante, image qui grandit jusqu'au plein écran (scène épinglée), cartes de formation qui glissent avec une légère inclinaison et une colonne plus rapide, objets flottants qui convergent, mots qui s'allument, compteurs, lettres du pied de page en vague.
- Sans JavaScript ou avec « réduire les animations », tout s'affiche dans son état final.
- Réversible : retirer `<ScrollFx />` de `page.tsx` fige la page dans son état final.

## 2026-12-03 — Animations étendues à tout le site

- `ScrollFx` déplacé dans `src/components/fx/` et monté une seule fois dans le layout ; il se relance à chaque navigation.
- Les éléments ne sont masqués que s'ils sont enregistrés par le moteur (sous la ligne de flottaison au chargement) : un contenu ajouté ensuite (filtres du catalogue) reste toujours visible.
- Effets portés par les composants partagés : en-tête de page qui s'éloigne au défilement, titres qui montent derrière un masque, photos dont le cadre s'ouvre pendant un léger dézoom, cartes qui se soulèvent au survol, listes et grilles révélées en cascade.
- Les pages gardent leur design actuel ; seule l'accueil suit le test design.md.

## 2026-12-04 — Design de l'accueil étendu à tout le site

- Les jetons du thème (`@theme`) suivent maintenant design.md partout : lin, charbon, terracotta, sauge ; Plus Jakarta Sans pour titres et texte, Fraunces pour le logotype et les touches éditoriales, JetBrains Mono pour les données (durées, prix, dates, notes).
- Classe `.on-dark` : inverse les jetons dans les blocs sombres (haut de page, fiche formation), sans dupliquer les composants.
- En-tête en pastilles flottantes et pied de page terracotta communs à toutes les pages ; menu complet conservé (règle des 3 clics, bouton « Demander un devis » permanent).
- Cartes formation : panneau coloré et illustration par thème, repères en étiquettes mono.
- Les directions A et B gardent leur ancien style via `.theme-classic` (comparaison client), avec l'en-tête et le pied de page communs.

## 2026-12-04 — Couleurs reprises de la page de vente « Nos offres »

- Source : la page de vente fournie par le client (fichier HTML destiné à Google Sites). Seules les couleurs sont reprises ; mise en page et polices de design.md inchangées.
- Fonds blanc et gris clair (#F2F3F5), encre et blocs sombres anthracite (#1F2328, #2E3238), texte secondaire #6B6F76.
- Orange : #C9521A pour le texte, les boutons et le pied de page (contraste 6:1 sur blanc, AA) ; #E8601A, celui de la page, réservé aux décors et lueurs (3,4:1, insuffisant pour du texte courant) ; #B84A10 au survol.
- Vert de validation #17804F (plus foncé que le #1E9C62 de la page, pour rester lisible en petit texte).
- Directions A, B et C et e-mails : couleurs inchangées.

## 2026-12-04 — Mode clair / sombre

- Mode clair par défaut : c'est la version la plus fidèle à la page de vente du client (blanc, gris clair, anthracite, orange).
- Mode sombre : fonds anthracite (#15171A, surfaces #1F2328), orange #FF8A4C, celui que la page de vente emploie sur ses blocs sombres.
- Bouton soleil / lune dans l'en-tête ; choix mémorisé dans le navigateur (localStorage) et appliqué avant l'affichage par un petit script dans <head>, sans flash.
- Les blocs volontairement sombres (hauts de page, « Six expertises ») restent sombres dans les deux modes (`.on-dark`) ; les sections claires de l'accueil s'inversent (`.surface-light`).
- Hors périmètre : directions A, B, C (comparaison client) et tableau de bord, qui restent en clair.

## 2026-12-04 — En-tête et hauts de page clairs (mode clair)

- Pastilles de l'en-tête blanches (fond blanc à 90 %, filet et ombre légère), menu mobile blanc, bandeau « Données de démonstration » gris clair.
- « Demander un devis » passe en orange, comme le bouton principal de la page de vente.
- Hauts de page (accueil compris) repris du héros de la page de vente : fond blanc, lueur orange douce, grille de 60 px très légère, filet en bas.
- Mode sombre inchangé : pastilles et hauts de page anthracite.
