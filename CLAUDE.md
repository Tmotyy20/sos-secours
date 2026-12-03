# CLAUDE.md : refonte du site SOS SECOURS

Réponds et rédige en français. Le code (noms, commits) est en anglais.

## 0. Cadre actuel : POC

- But : **convaincre le client**. Le rendu visuel et la fluidité des parcours priment.
- Échéance : **17/12/2026 au plus tard**.
- À démontrer : vitrine et catalogue, devis et inscription, boutique, notes et dashboard.
- Livraison : **lien en ligne privé**.
- Les sections suivantes décrivent la cible. En cas de conflit, la section 0 l'emporte pour le POC.

Règles du POC :
- Données de démonstration réalistes, avec une mention visible « Données de démonstration ». Les notes, sessions, stocks et inscriptions fictifs ne sont jamais présentés comme réels.
- Aucune donnée personnelle réelle. Les e-mails sont capturés par un serveur de test, rien n'est envoyé à de vraies personnes.
- Site non indexé (`noindex`) et protégé par mot de passe.
- Hors périmètre : paiement, remplacement complet de Hop3team, blog, migration DNS, redirections.

## 1. Mission

Reconstruire https://www.sos-secours.fr/ (aujourd'hui sur Google Sites) pour un organisme de formation à la sécurité.

Objectifs, par priorité :
1. Vendre : générer des inscriptions et des demandes de devis.
2. Positionner SOS SECOURS comme un **acteur de la sécurité**, pas un simple prestataire.
3. Montrer le **haut niveau** (exigence, qualité mesurée, références).
4. Respecter les obligations réglementaires (section 8).

Cibles : **1. le luxe**, **2. le BTP**. En cas d'arbitrage, le luxe passe en premier.

## 2. Règles non négociables

- Tout contenu est accessible en **3 clics maximum** depuis n'importe quelle page.
- Design **sobre et classe**. Mobile d'abord.
- **N'invente rien** (hors données de démonstration signalées, section 0) : ni chiffre, ni avis, ni client, ni agrément, ni tarif, ni habilitation. S'il manque une information, écris `[À CONFIRMER CLIENT : …]` et ajoute-la à `docs/questions-client.md`.
- Pas de page « Services » : les anciens services deviennent des composants du **Pack sur mesure**.
- Hop3team peut être abandonné : le site porte **son propre catalogue** et ses inscriptions (voir section 6).

## 3. Existant (relevé le 03/12/2026, à revérifier)

- SOS SECOURS, 29 avenue Georges Politzer, 78190 Trappes. 01.82.20.01.01, contact@sos-secours.fr. Lundi à vendredi, 9 h à 18 h.
- NDA : 11 78 80819 78. Certification Qualiopi affichée.
- Formations visibles : SST, ARI, habilitation électrique, gestes de premiers secours, réalité virtuelle. Le catalogue complet est sur sos-secours.hop3team.com (non lu : demander un export).
- Services : référentiels, postes de secours, journée sécurité, création pédagogique, accompagnement, vérification des hydrants.
- Matériel : Resqme (8,33 € HT, minimum 100 pièces), masque RCP, extincteur, gilets (évacuation, guide-file, serre-file), Secu Box, défibrillateurs Defibtech Lifeline et batterie, trousse de secours, kit maquillage, garrot tourniquet, pansement israélien, sprays d'odeur.
- Logos de la page Références : Knauf Industries, BDO, Groupe Atlantic, Sodexo, Fédération Française de Football, Guerlain, LEO Pharma, Groupe Rougnon, Elsia, Planisware, L'Oréal, Crédit Mutuel, Marcel Worldwide, Bricorama, Centre des Monuments Nationaux, Seris Security, U Enseigne, Citallios, Eaton, Safti.
- Indicateurs affichés : équipe et formateur 4,94/5 ; contenu 4,86/5 ; moyens 4,86/5 ; accomplissement 100 % ; réussite 99,9 % ; taux de réponse 2024 92 %. Ne pas les republier sans période, effectif et méthode de calcul.

## 4. Arborescence

Menu : **Formations · Sur mesure · Boutique · Références · Qualité · Contact**, plus un bouton permanent « Demander un devis ».

| Page | Contenu |
|---|---|
| `/` | Promesse, deux entrées (luxe, BTP), formations phares, indicateurs, logos, Qualiopi, appel au devis |
| `/formations` | Catalogue filtrable (thème, secteur, modalité) |
| `/formations/[slug]` | Fiche complète, note de la formation, inscription ou devis |
| `/sur-mesure` | Conception de formations sur mesure et « Pack sur mesure » (les 6 anciens services), formulaire dédié |
| `/secteurs/luxe`, `/secteurs/btp` | Enjeux, formations et références du secteur |
| `/boutique`, `/boutique/[slug]` | Matériel |
| `/references` | Entreprises accompagnées |
| `/qualite` | Indicateurs, méthode de calcul, Qualiopi, accessibilité handicap |
| `/contact` | Formulaire, coordonnées, carte chargée après consentement |
| Pied de page | Mentions légales, CGV, confidentialité, cookies, règlement intérieur, accessibilité |

**Références** : bandeau de logos en accueil, sélection par secteur sur les pages secteurs et les fiches formation, liste complète sur `/references`. Proposer au client des études de cas courtes (besoin, dispositif, résultat) uniquement avec accord écrit.

**Blog / actualités** : optionnel, hors V1. Prévoir le modèle de données, ne pas l'afficher vide.

## 5. Design

Base de départ pour le POC (aucune charte fournie ; récupérer d'abord le logo vectoriel) :
- Fond ivoire ou blanc cassé, texte anthracite, un seul accent (rouge profond), utilisé avec parcimonie.
- Titres en serif élégante, texte en sans-serif très lisible. Polices auto-hébergées.
- Grandes marges, grilles régulières, animations discrètes.
- Vraies photos de formations. Pas de banque d'images générique, pas d'urgence dramatisée, pas de bandeaux promo.
- Ton : précis, calme, expert. Vouvoiement.

Produire **2 directions** pour l'accueil, puis continuer avec la meilleure sans attendre (section 10).

## 6. Fonctionnalités

### Catalogue et inscription
- Sessions datées avec places restantes (inter) et demande sur devis (intra).
- Inscription : entreprise, contact, participants, besoins d'adaptation (facultatif), acceptation des CGV, confirmation par e-mail.
- **Avant de couper Hop3team**, lister ce qu'il fait réellement (conventions, convocations, émargements, attestations, évaluations, bilan). Chaque fonction doit avoir un remplaçant ou une décision écrite du client. Exporter l'historique, qui sert de preuve d'audit.

### Notes par formation, remontées automatiquement
- Fin de session : e-mail avec lien unique d'évaluation, une réponse par participant.
- Critères repris de l'existant : formateur, contenu, moyens.
- La fiche formation affiche moyenne, nombre de réponses, taux de réponse et période. Aucune saisie manuelle de la moyenne.
- Seuil d'affichage : 5 réponses (proposition).

### Dashboard (accès réservé ; MFA après le POC)
- Demandes de devis et inscriptions, par statut, formation et secteur.
- Remplissage des sessions.
- Indicateurs qualité : satisfaction, réussite, accomplissement, taux de réponse, par formation et par période, export CSV.
- Gestion du catalogue, des sessions, des produits et des références sans toucher au code.

### Boutique
- V1 (proposition) : catalogue avec panier de devis, **sans paiement en ligne**. Le paiement n'est ajouté que si le client le demande.
- Fiche : photo, référence, description, prix HT/TTC s'il est confirmé, quantité minimale.

## 7. Technique

Retenu pour le POC :
- Next.js (App Router), TypeScript, Tailwind CSS.
- Payload CMS (back-office dans la même application), PostgreSQL.
- Docker Compose : application, base, serveur d'e-mails de test, reverse proxy HTTPS avec mot de passe.
- Hébergement du POC : un VPS dans l'UE. L'hébergement final reste à décider.
- Ne pas utiliser l'offre Vercel Hobby, réservée à un usage non commercial.
- Utiliser les versions stables (pas de bêta) et vérifier la documentation officielle avant d'écrire du code.
- Modèles : `Course`, `Session`, `Registration`, `Evaluation`, `Product`, `QuoteRequest`, `Reference`, `Sector`.
- Un script `seed` recrée toutes les données de démonstration.
- Aucun secret dans le dépôt. Validation côté serveur.

## 8. Réglementaire

À faire valider par le client ou son conseil avant mise en ligne.

**Qualiopi** (référentiel modifié par le décret n° 2026-728, applicable depuis le 01/11/2026) :
- Chaque fiche formation affiche : prérequis, objectifs, type de reconnaissance, durée, modalités pédagogiques, méthodes, modalités de financement, délais d'accès, tarifs, contacts, modalités d'évaluation, accessibilité handicap. Ces champs sont **obligatoires** dans le CMS : pas de publication si l'un manque.
- Indicateurs de résultats publiés **avec leur méthode de calcul**.
- Aucune formule laissant croire qu'un financement est acquis.
- Logo Qualiopi : respecter la charte d'usage et la charte graphique ; mentionner la catégorie d'actions certifiée.

**Organisme de formation** :
- NDA, uniquement sous la forme : « Enregistré sous le numéro 11 78 80819 78. Cet enregistrement ne vaut pas agrément de l'État. »
- Ne jamais écrire « agréé » ni afficher un logo d'habilitation (SST/INRS…) sans justificatif en cours de validité. Ne pas utiliser le logo INRS institutionnel.

**Légal** (absent ou incomplet sur le site actuel) :
- Mentions légales : forme juridique, capital, SIRET, directeur de publication, hébergeur.
- Accessibilité handicap : référent et modalités d'adaptation.
- RGPD : minimisation, durées de conservation, registre, droits. Cookies : refus aussi simple que l'acceptation.
- CGV distinctes pour le matériel ; si vente à des particuliers : rétractation et médiateur de la consommation.
- Vente en ligne : obligation d'accessibilité numérique depuis le 28/06/2025 (exemption pour les microentreprises). Dans tous les cas, viser WCAG 2.1 AA.

## 9. SEO et migration

- Redirections 301 depuis les anciennes URL, accents compris (`/accueil`, `/actualités`, `/matériel`, `/références`, `/services/*`, `/réglementaire`).
- `/services/*` redirige vers `/sur-mesure`.
- Métadonnées, sitemap, données structurées (`Organization`, `Course`, `Product`).
- Bascule DNS : **ne pas toucher aux enregistrements MX**.

## 10. Méthode de travail : autonomie

Avance seul, sans demander de validation entre les lots : plan, code, dépendances, commits, tests, déploiement sur la préproduction privée.
Face à un choix ouvert, prends l'option la plus simple et réversible, puis note-la dans `docs/decisions.md`.

Arrête-toi et demande avant :
- tout achat ou service payant ;
- toute action sur le domaine, le DNS, les e-mails ou le site actuel ;
- toute publication publique ou tout message au client ou à un tiers ;
- toute suppression de données hors du projet.

Si un accès manque (VPS, domaine de test), termine tout ce qui peut l'être en local et signale le blocage.

Calendrier :
| Jours | Lot |
|---|---|
| 1 | Socle, Docker, déploiement vide en ligne |
| 2 à 3 | Design : 2 variantes de l'accueil, en choisir une, garder l'autre pour la présentation |
| 4 à 6 | Catalogue, fiches, sur mesure, références |
| 7 à 8 | Devis et inscription |
| 9 à 10 | Évaluations, notes automatiques, dashboard |
| 11 | Boutique |
| 12 à 14 | Finitions, tests, scénario de démo, marge |

En cas de retard, simplifie la boutique en premier, puis le dashboard. Ne sacrifie pas le design.

Après chaque lot : mets à jour `docs/avancement.md` (fait, reste, blocages).
Un lot est terminé quand : tests et build passent, rendu vérifié sur mobile et ordinateur, règle des 3 clics respectée, aucun contenu inventé hors données de démonstration signalées.

Scénario de démo à garantir : accueil → fiche formation → inscription → évaluation par lien → note mise à jour → dashboard → panier de devis en boutique.

## 11. Questions ouvertes (à copier dans `docs/questions-client.md`)

1. Confirmez-vous l'abandon de Hop3team ? Quelles fonctions utilisez-vous aujourd'hui ?
2. Boutique : devis seul ou paiement en ligne ? Clients particuliers ? Tarifs et stocks ?
3. Quelles habilitations et certifications détenez-vous, avec quels justificatifs ?
4. Quels logos et témoignages avons-nous le droit d'afficher ?
5. Qui sont les « sociétés avec lesquelles on travaille » à mettre en avant : clients, partenaires ou fournisseurs ?
6. Logo, charte, photos et vidéos disponibles ?
7. Qui administre le site après livraison ? Quel budget d'hébergement ?
8. Accès au domaine, au DNS et au compte Google ?

## 12. Futurs agents (plus tard, un skill par rôle)

| Rôle | Sections de référence |
|---|---|
| PO | 0, 1, 4, 10, 11 |
| Designer UI | 4, 5 |
| Front | 4, 5, 6, 9 |
| Back | 6, 7 |
| DevOps | 7, 9, 10 |
| QA et review | 2, 8, 10 |
