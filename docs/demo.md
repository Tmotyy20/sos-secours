# Scénario de démonstration

Durée : 10 à 15 minutes. Toutes les données sont **fictives** (bandeau « Données de démonstration » sur chaque page).

## Avant la démo

```bash
make seed        # local : remet les données de démonstration à zéro
make deploy-seed # sur le VPS, quand il existe
```

Le seed remet le lien d'évaluation de démonstration à l'état « non utilisé ». **Il ne sert qu'une fois** : relancer le seed avant chaque démo.

| Quoi | Local | Pile Docker / VPS |
|---|---|---|
| Site | http://localhost:3200 | http://localhost:8080 (identifiant `BASIC_AUTH_USER` et mot de passe transmis à part) |
| Back-office | `/admin` | idem |
| Dashboard | `/dashboard` | idem |
| E-mails capturés | http://localhost:8025/mail/ | `/mail/` |

Compte back-office : `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` du fichier `.env` (jamais dans le dépôt).

## Déroulé

1. **Accueil** (`/`) : la promesse est visible sans défiler. Montrer les deux entrées Luxe et BTP, les 3 formations phares, les indicateurs (avec leur période et leur base), les références et le bloc Qualiopi. Option : la direction B sur `/directions/b`.
2. **Fiche formation** : cliquer sur « Sauveteur Secouriste du Travail (SST) ». Montrer la note (moyenne, nombre de réponses, taux de réponse, période), puis les champs Qualiopi et les sessions avec leurs places restantes. **Noter le nombre de réponses.**
3. **Inscription** : « S'inscrire » sur la session du 14/01/2027 (presque complète). Saisir un participant, l'entreprise, le contact et un e-mail en `@exemple.test`. Envoyer d'abord sans cocher les CGV pour montrer la validation, puis cocher et confirmer.
4. **E-mail** : dans la boîte de test (`/mail/`), ouvrir la confirmation envoyée au contact, puis la notification envoyée à l'équipe.
5. **Évaluation par lien** : ouvrir `/evaluation/demo-sst-7c41e9a2b85f` (le lien que reçoit « Camille Durand », stagiaire fictive de la session du 19/11/2026). Noter les trois critères et envoyer.
6. **Note mise à jour** : revenir sur la fiche SST. Le nombre de réponses a augmenté de 1 et la moyenne est recalculée. Rouvrir le lien : « Évaluation déjà enregistrée » (usage unique).
7. **Dashboard** (`/dashboard`, connexion avec le compte back-office) :
   - l'inscription faite à l'étape 3 apparaît dans « Inscriptions » ;
   - remplissage des sessions ;
   - satisfaction et résultats par formation ;
   - export CSV ;
   - « Envoyer les liens d'évaluation » pour la session MAC SST du 26/11/2026 : 6 e-mails partent vers la boîte de test, chacun avec son lien unique.
8. **Boutique** (`/boutique`) : ouvrir le Resqme (seul prix confirmé : 8,33 € HT, minimum 100), « Ajouter au panier de devis », ajouter un produit « Sur devis », ouvrir le panier, remplir et envoyer. La demande apparaît dans le dashboard et l'e-mail dans la boîte de test.

À montrer aussi, si le temps le permet : `/sur-mesure` (Pack des 6 anciens services), `/qualite#methode`, le back-office (modifier une session, un produit, une référence sans toucher au code).

## Test automatique

`tests/e2e/demo.e2e.spec.ts` rejoue ce scénario de bout en bout (étapes 1 à 8, e-mails vérifiés dans Mailpit). Il est lancé par `make test`.
