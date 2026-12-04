# Charte graphique SOS SECOURS — prompt

> Prompt prêt à coller dans un outil d'IA (génération de pages, de maquettes, de visuels) ou à remettre à un designer.
> Il décrit la charte **telle qu'elle est appliquée dans le POC** au 04/12/2026 : mise en page et typographie issues de `design.md`, couleurs reprises de la page de vente « Nos offres » du client.
> Les valeurs viennent du code (`src/app/(frontend)/styles.css`, composants `src/components`). En cas d'écart, le code fait foi.

---

```text
Tu conçois des pages et des visuels pour SOS SECOURS, organisme de formation à la sécurité
(secourisme SST / PSC / gestes qui sauvent, incendie et évacuation, risque électrique, réalité
virtuelle), basé à Trappes (78). Cibles prioritaires : le luxe, puis le BTP. Respecte strictement
la charte ci-dessous.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. POSITIONNEMENT ET TON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Promesse : « Apprendre les gestes qui sauvent, avec calme et assurance. »
- Ton : précis, calme, expert, humain. Vouvoiement. Phrases courtes et concrètes.
- On dédramatise : jamais de peur, de sang, de sirènes, d'urgence spectaculaire ni de
  discours culpabilisant. On parle de gestes simples, de confiance, de transmission.
- Appels à l'action explicites : « Voir les prochaines dates », « S'inscrire »,
  « Demander un devis », « Organiser une session dans mon entreprise ».
- Les informations pratiques sont toujours visibles : durée exacte, public, prérequis,
  format (inter / intra), tarif ou « Sur devis », certification.
- N'invente rien : ni chiffre, ni avis, ni client, ni agrément, ni tarif. Une information
  manquante s'écrit « [À CONFIRMER CLIENT : …] ». Toute donnée fictive porte la mention
  « Données de démonstration ». Ne jamais écrire « agréé ».

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. COULEURS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Deux modes. Le MODE CLAIR est le mode par défaut et la référence de marque.

MODE CLAIR (défaut)
- Fond principal ............ #FFFFFF  blanc
- Surfaces / encadrés ....... #F2F3F5  gris clair (fiches, cartes produit, formulaires)
- Filets et bordures ........ #E1E3E7  (1 px, jamais plus épais)
- Texte principal ........... #1F2328  anthracite
- Texte secondaire .......... #6B6F76  gris (durées, lieux, notes, légendes)
- Blocs sombres ............. #2E3238  anthracite (dégradé vers #3A3F47)
- Gris neutre de panneau .... #4A4F57
- Accent orange (texte, boutons, pied de page) ... #C9521A
- Orange vif (décor seulement : lueurs, grands aplats illustrés) ... #E8601A
- Orange survol ............. #B84A10
- Orange sur fond sombre .... #FF8A4C
- Validation (places dispo, réussite) ... #17804F

MODE SOMBRE
- Fond ...................... #15171A
- Surfaces .................. #1F2328
- Filets .................... blanc à 12 % d'opacité
- Texte principal ........... #F2F3F5
- Texte secondaire .......... #A9ADB4
- Accent .................... #FF8A4C (survol #E8601A)
- Validation ................ #4CC38A
- Les blocs prévus sombres et le pied de page orange restent identiques.

RÈGLES COULEUR
- Un seul accent : l'orange. Utilisé avec parcimonie (boutons principaux, chiffres clés,
  numéros d'étapes, pied de page). Jamais de bleu, violet, néon ou dégradé criard.
- Contraste WCAG 2.1 AA obligatoire. Texte orange sur blanc : #C9521A uniquement
  (6:1). #E8601A (3,4:1) est interdit pour du texte courant ; texte blanc sur #C9521A autorisé.
- Lueur de marque : un dégradé radial orange très doux (13 % d'opacité, ellipse 60 % × 50 %
  centrée à 80 % / 50 %, plus une seconde à 6 % en bas à gauche) sur fond blanc,
  avec une grille de 60 px en lignes anthracite à 3,5 % d'opacité.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. TYPOGRAPHIE (polices auto-hébergées)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Titres et texte : Plus Jakarta Sans.
  Titres en graisse 400 (normal), interlettrage serré (−0,035 em à −0,045 em),
  retour à la ligne équilibré.
- Logotype et touches éditoriales : Fraunces (axes SOFT 100, WONK 1 pour le logotype ;
  SOFT 60 pour les citations et noms de références).
- Données pratiques : JetBrains Mono, réservée aux durées (« 2 jours (14 heures) »), tarifs,
  dates, notes (« 4,71 / 5 »), numéros d'étapes (« 01 », « 02 »), étiquettes.

Échelle
- Très grand titre de page : clamp(2,8 rem → 6,2 rem), interligne 0,98.
- Titre de section : clamp(2,2 rem → 4,25 rem), interligne 1,02.
- Titres de section éditoriaux (accueil) : jusqu'à 6,5 rem, interlettrage −0,045 em.
- Logotype géant (ouverture, pied de page) : jusqu'à 15–19 rem.
- Corps : 15 px mobile, 16 px ordinateur, interligne généreux (≈ 1,6).
- Étiquette (« eyebrow ») : JetBrains Mono 11 px, dans une pastille.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. MISE EN PAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Mobile d'abord. Conteneur max 1 400 px, marges latérales 20 / 32 / 40 px.
- Grandes respirations : sections de 96 px (mobile) à 144 px (ordinateur) de hauteur de marge.
- Grilles régulières ; colonnes décalées en hauteur pour les cartes (effet éditorial).
- Alternance de blocs : blanc → anthracite → gris clair → orange (pied de page).
- Haut de chaque page : bloc blanc avec la lueur orange et la grille, très grand titre,
  étiquette au-dessus, chapeau en gris, filet de 1 px en bas. Fine arche de fenêtre en filet
  (anthracite 7 %) en décor.
- Tout contenu accessible en 3 clics maximum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. COMPOSANTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Formes
- Rayons : 6 px pour cartes, encadrés, photos, champs ; pastille complète (999 px) pour
  boutons, étiquettes, navigation. Pas d'angles vifs, pas de rayons intermédiaires.
- Ombres quasi absentes ; au survol d'une carte : légère élévation (−6 px) et ombre diffuse.

En-tête (flottant, sans barre)
- Pastilles séparées posées sur la page : logotype « SOS-Secours » (Fraunces), navigation
  (Formations · Sur mesure · Boutique · Références · Qualité · Contact), panier de devis,
  bouton clair/sombre, bouton « Demander un devis ».
- Pastilles blanches à 90 %, filet 1 px anthracite 8 %, ombre très légère, texte anthracite.
  Page active : pastille anthracite, texte blanc.
- « Demander un devis » : pastille orange #C9521A, texte blanc, toujours visible.
- Mobile : menu plein écran blanc, grands intitulés (2 rem) numérotés 01 à 06 en mono.

Boutons
- Principal : pastille anthracite, texte blanc, 14 px medium, survol orange.
- Secondaire : pastille à filet anthracite, survol plein.
- Action forte : pastille orange, texte blanc. Flèche « ↗ » ou « → » en fin de libellé.

Étiquettes / chips
- Pastille JetBrains Mono 11 px, fond anthracite à 7 % (blanc à 10 % sur fond sombre).
  Ex. : « 2 h », « Intra · Inter », « Dès 290 € HT », « Certificat SST ».

Fiches formation
- Panneau 4:3 coloré selon le thème, avec une illustration au trait fin centrée :
  Secourisme → orange #C9521A, cœur et tracé de pouls, trait blanc.
  Incendie → anthracite #2E3238, soleil rayonnant, trait #FF8A4C.
  Électrique → gris #4A4F57, défibrillateur / éclair, trait #C3C7CD.
  Réalité virtuelle → gris clair #E6E8EB, cercles concentriques, trait anthracite.
- Étiquette de thème en haut à gauche ; pastille « ↗ » qui apparaît au survol.
- Sous le panneau : titre 1,35 rem, résumé 3 lignes en gris, chips (durée, modalités, prix),
  note « ★ 4,71 / 5 · 31 avis » uniquement à partir de 5 réponses.

Illustrations
- Pictogrammes au trait fin (1,2 px), extrémités arrondies, couleur courante :
  cœur-pouls, casque à croix, mains ouvertes, défibrillateur, cercles, soleil, mémo, arche.
- Pas d'émojis, pas d'icônes génériques empilées en 3 colonnes identiques.

Photos
- Uniquement de vraies photos de formation : petit groupe, salle lumineuse, formateur
  attentif, matériel posé. Jamais de banque d'images ni de mise en scène dramatique.
- En attendant : emplacement gris clair à lueur douce, coins 6 px, mention
  « Photo à fournir · … » en mono dans une pastille.

Formulaires
- Champs : fond blanc (surface en sombre), filet 1 px, rayon 6 px, libellé au-dessus,
  champ obligatoire marqué « * », erreur en orange sous le champ.
- Options (cases, sessions) : cartes gris clair arrondies ; sélection = filet anthracite.

Pied de page
- Grand aplat orange #C9521A, texte blanc. Quatre colonnes numérotées (1 Menu, 2 Formations,
  3 Contact, 4 Qualité) avec pastilles numérotées.
- Logotype géant « SOS Secours » en Fraunces qui déborde légèrement en bas.
- Ligne finale : © année, mentions légales, CGV, confidentialité, cookies, règlement
  intérieur, accessibilité.
- Mention obligatoire : « Enregistré sous le numéro 11 78 80819 78. Cet enregistrement ne
  vaut pas agrément de l'État. » Mention Qualiopi avec la catégorie d'actions certifiée.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. MOUVEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Esprit : doux, inertiel, éditorial (inspiration casamomo.at). Le défilement natif n'est
jamais détourné. Courbe principale : cubic-bezier(0.2, 0.7, 0.2, 1).
- Apparitions : les blocs montent de 56 px avec une inclinaison de 1,5° (opacité 0,9 s,
  mouvement 1,2 s) ; éléments d'une même rangée décalés de 90 ms.
- Titres de page : chaque ligne monte derrière un masque au chargement (1,1 s).
- Logotype d'ouverture : lettres qui montent une à une (60 ms d'écart, légère rotation).
- Ouverture d'accueil : le fond zoome (+14 %), le contenu s'efface et descend, la section
  suivante le recouvre.
- Image qui s'agrandit jusqu'au plein écran dans une scène épinglée (de 52 % à 100 %,
  coins de 48 px à 0).
- Cartes formation : glissent de 140 px avec 3° d'inclinaison ; l'image se dézoome dans son
  cadre (140 % → 100 %) ; une colonne défile plus vite que l'autre.
- Photos : le cadre s'ouvre pendant un léger dézoom (122 % → 100 %).
- Grandes phrases : les mots s'allument progressivement (opacité 15 % → 100 %).
- Chiffres clés : comptent depuis 0 à l'apparition (1,6 s).
- Pied de page : les lettres du logotype remontent en vague.
- « Réduire les animations » activé : tout s'affiche directement dans son état final.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
7. INTERDITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Fond bleu nuit ou violet, néons, dégradés criards, bandeaux promotionnels.
- Visuels anxiogènes, urgence dramatisée, rouge vif « alarme ».
- Plus d'une couleur d'accent ; orange vif #E8601A en texte courant.
- Logos d'habilitation (INRS, SST…) sans justificatif valide ; logo INRS institutionnel.
- Formules laissant croire qu'un financement est acquis (« 100 % financé »).
- Chiffres, avis ou références non fournis par le client.
```
