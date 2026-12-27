# Critères d'acceptation : QA Demo Store

Critères d'acceptation des 58 user stories livrées du [Product Backlog](PRODUCT_BACKLOG.md), soit 276 scénarios.

- **Version de référence :** 2.1.0
- **Date :** 27/12/2026

## Conventions

- **Point de départ.** Sauf mention contraire, un scénario commence avec la boutique en français, le jeu de données `default` et un navigateur vierge.
- **Dates.** Pour obtenir les dates indiquées, figez l'horloge au 12 octobre 2026 à 10:00 avec `?now=2026-10-12T10:00:00%2B02:00`, sauf si le scénario donne une autre date.
- **Jeu de données.** Un scénario nommé, comme `order-history`, se charge dans la barre QA (`?qa=1`). Les commandes `ORD-HIST-…` viennent de `order-history`.
- **Identifiant.** Chaque scénario a un identifiant stable, comme `US-02-S3`, à reprendre dans un test automatisé.
- **Écart connu.** Le scénario décrit le comportement attendu, mais l'application se comporte autrement. L'écart est gardé pour l'entraînement : voir [Écarts et questions](specs/ECARTS_ET_QUESTIONS.md).
- **Comptes.** Les scénarios valent pour un compte normal. Les comptes à problème contiennent des défauts volontaires, à chercher vous-même (US-39).

## Sommaire

- [P1 : indispensable](#p1--indispensable)
  - [US-01 : Parcourir les produits page par page](#us-01--parcourir-les-produits-page-par-page)
  - [US-02 : Chercher un produit par mot-clé](#us-02--chercher-un-produit-par-mot-clé)
  - [US-03 : Consulter la fiche d'un produit](#us-03--consulter-la-fiche-dun-produit)
  - [US-04 : Ajouter un produit à mon panier](#us-04--ajouter-un-produit-à-mon-panier)
  - [US-05 : Changer les quantités et retirer un article](#us-05--changer-les-quantités-et-retirer-un-article)
  - [US-06 : Connaître le total avec la livraison et la TVA](#us-06--connaître-le-total-avec-la-livraison-et-la-tva)
  - [US-07 : Créer un compte](#us-07--créer-un-compte)
  - [US-08 : Me connecter et me déconnecter](#us-08--me-connecter-et-me-déconnecter)
  - [US-09 : Commander en 4 étapes, puis recevoir une confirmation](#us-09--commander-en-4-étapes-puis-recevoir-une-confirmation)
  - [US-10 : Payer par carte de test ou à la livraison](#us-10--payer-par-carte-de-test-ou-à-la-livraison)
  - [US-11 : Consulter mes commandes et leur statut](#us-11--consulter-mes-commandes-et-leur-statut)
- [P2 : importante](#p2--importante)
  - [US-12 : Filtrer les produits par catégorie, prix, note et disponibilité](#us-12--filtrer-les-produits-par-catégorie-prix-note-et-disponibilité)
  - [US-13 : Trier les produits par nom, prix, note ou nouveauté](#us-13--trier-les-produits-par-nom-prix-note-ou-nouveauté)
  - [US-14 : Appliquer un code promo](#us-14--appliquer-un-code-promo)
  - [US-15 : Choisir le mode et le pays de livraison](#us-15--choisir-le-mode-et-le-pays-de-livraison)
  - [US-16 : Connaître la période de livraison avant de commander](#us-16--connaître-la-période-de-livraison-avant-de-commander)
  - [US-17 : Retrouver mon panier à ma prochaine visite](#us-17--retrouver-mon-panier-à-ma-prochaine-visite)
  - [US-18 : Annuler une commande qui n'est pas partie](#us-18--annuler-une-commande-qui-nest-pas-partie)
  - [US-19 : Simuler le remboursement d'un retour](#us-19--simuler-le-remboursement-dun-retour)
  - [US-20 : Demander un retour](#us-20--demander-un-retour)
  - [US-21 : Consulter et imprimer une facture](#us-21--consulter-et-imprimer-une-facture)
  - [US-22 : Payer en 3 ou 4 fois sans frais](#us-22--payer-en-3-ou-4-fois-sans-frais)
  - [US-23 : Modifier mon profil et mon adresse](#us-23--modifier-mon-profil-et-mon-adresse)
  - [US-24 : Lire les avis des clients](#us-24--lire-les-avis-des-clients)
  - [US-25 : Noter et commenter un produit](#us-25--noter-et-commenter-un-produit)
  - [US-26 : Accepter, refuser ou choisir mes cookies](#us-26--accepter-refuser-ou-choisir-mes-cookies)
  - [US-27 : Exporter mes données](#us-27--exporter-mes-données)
  - [US-28 : Donner ou retirer mon accord pour la newsletter](#us-28--donner-ou-retirer-mon-accord-pour-la-newsletter)
  - [US-29 : Supprimer mon compte](#us-29--supprimer-mon-compte)
  - [US-30 : Lire la politique de confidentialité](#us-30--lire-la-politique-de-confidentialité)
  - [US-31 : Utiliser la boutique au clavier](#us-31--utiliser-la-boutique-au-clavier)
  - [US-32 : Modifier le prix, le stock et la visibilité d'un produit](#us-32--modifier-le-prix-le-stock-et-la-visibilité-dun-produit)
  - [US-33 : Faire avancer une commande jusqu'à la livraison](#us-33--faire-avancer-une-commande-jusquà-la-livraison)
  - [US-34 : Rembourser un retour](#us-34--rembourser-un-retour)
  - [US-35 : Purger les données arrivées à échéance](#us-35--purger-les-données-arrivées-à-échéance)
  - [US-36 : Charger un scénario et réinitialiser les données](#us-36--charger-un-scénario-et-réinitialiser-les-données)
  - [US-37 : Figer l'horloge et les identifiants](#us-37--figer-lhorloge-et-les-identifiants)
  - [US-38 : Simuler des lenteurs et des pannes](#us-38--simuler-des-lenteurs-et-des-pannes)
  - [US-39 : Me connecter avec un compte à problème](#us-39--me-connecter-avec-un-compte-à-problème)
  - [US-40 : Appeler les mêmes règles par une API HTTP](#us-40--appeler-les-mêmes-règles-par-une-api-http)
  - [US-41 : Reprendre la main si l'application ne démarre pas](#us-41--reprendre-la-main-si-lapplication-ne-démarre-pas)
  - [US-54 : Consulter les e-mails simulés de la boutique](#us-54--consulter-les-e-mails-simulés-de-la-boutique)
  - [US-55 : Suivre des exercices QA guidés](#us-55--suivre-des-exercices-qa-guidés)
  - [US-57 : Commander à nouveau les mêmes articles](#us-57--commander-à-nouveau-les-mêmes-articles)
  - [US-58 : Changer mon mot de passe](#us-58--changer-mon-mot-de-passe)
  - [US-60 : Modifier ou supprimer mon avis](#us-60--modifier-ou-supprimer-mon-avis)
- [P3 : confort](#p3--confort)
  - [US-42 : Garder des produits en favoris](#us-42--garder-des-produits-en-favoris)
  - [US-43 : Ajouter un favori au panier](#us-43--ajouter-un-favori-au-panier)
  - [US-44 : Comparer jusqu'à trois produits](#us-44--comparer-jusquà-trois-produits)
  - [US-45 : Retrouver les produits consultés récemment](#us-45--retrouver-les-produits-consultés-récemment)
  - [US-46 : Demander à être prévenu d'un retour en stock](#us-46--demander-à-être-prévenu-dun-retour-en-stock)
  - [US-47 : Gagner des points et suivre mon niveau](#us-47--gagner-des-points-et-suivre-mon-niveau)
  - [US-48 : Payer une partie de ma commande avec mes points](#us-48--payer-une-partie-de-ma-commande-avec-mes-points)
  - [US-49 : Consulter les ventes sur une période](#us-49--consulter-les-ventes-sur-une-période)
  - [US-50 : Savoir quels produits réapprovisionner, et en quelle quantité](#us-50--savoir-quels-produits-réapprovisionner-et-en-quelle-quantité)
  - [US-51 : Afficher la boutique en français ou en anglais](#us-51--afficher-la-boutique-en-français-ou-en-anglais)
  - [US-52 : Choisir un thème clair ou sombre](#us-52--choisir-un-thème-clair-ou-sombre)
  - [US-53 : Choisir le tri et le nombre de produits par page par défaut](#us-53--choisir-le-tri-et-le-nombre-de-produits-par-page-par-défaut)
- [Récapitulatif](#récapitulatif)

## P1 : indispensable

### US-01 : Parcourir les produits page par page

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite parcourir les produits page par page\
Afin de découvrir la boutique.

**Description**

- La boutique présente tous les produits actifs, sans connexion.
- Les produits sont répartis en pages de 4, 8 ou 16. La valeur de départ est 8.
- Un produit en promotion affiche son prix réduit, son ancien prix et le pourcentage de remise.
- Le stock est indiqué ainsi : « Rupture de stock » à 0, « Stock faible » de 1 à 5, « En stock » au-delà de 5.
- Un produit désactivé par l'administrateur n'apparaît pas.

**Détail des champs**

- **Par page :** liste, obligatoire, valeurs 4, 8 ou 16, 8 par défaut.

**Affichage**

- Chaque carte montre l'image, le nom, la catégorie, la note, le prix et le stock.
- Le nombre total de produits s'affiche au-dessus des cartes, et les numéros de page au-dessous.
- Un clic sur le nom ou l'image ouvre la fiche du produit.

**Critères d'acceptation**

**Scénario 1 – Première page** (`US-01-S1`)

ÉTANT DONNÉ un visiteur qui ouvre la boutique\
QUAND la page est affichée\
ALORS « 18 produit(s) » s'affiche\
ET 8 cartes sont visibles, triées par nom\
ET 3 pages sont proposées

**Scénario 2 – Changer de page** (`US-01-S2`)

ÉTANT DONNÉ un visiteur sur la première page\
QUAND il clique sur la page 3\
ALORS les 2 derniers produits s'affichent : « USB-C Hub » et « Wireless Headphones »

**Scénario 3 – Changer le nombre de produits par page** (`US-01-S3`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il choisit 16 dans la liste « Par page »\
ALORS 16 cartes sont visibles\
ET 2 pages sont proposées

**Scénario 4 – Produit en promotion** (`US-01-S4`)

ÉTANT DONNÉ le produit « Wireless Headphones », à 99,99 € et en promotion\
QUAND le visiteur voit sa carte\
ALORS le prix affiché est 79,99 €\
ET l'ancien prix 99,99 € et la remise de 20 % sont visibles

**Scénario 5 – Limites des niveaux de stock** (`US-01-S5`)

ÉTANT DONNÉ « Aroma Diffuser » avec un stock de 0, « Ergonomic Chair » de 5 et « Controller Pro » de 7\
QUAND le visiteur voit leurs cartes\
ALORS les niveaux affichés sont, dans l'ordre, « Rupture de stock », « Stock faible » et « En stock »

**Scénario 6 – Catalogue vide** (`US-01-S6`)

ÉTANT DONNÉ une boutique sans produit (scénario `empty-catalog`)\
QUAND un visiteur ouvre la boutique\
ALORS « Aucun produit trouvé » s'affiche\
ET aucune carte n'est visible

**Référence :** [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue), règles `ENG-CAT-01`, `ENG-CAT-02`, `ENG-CAT-05`, `API-CAT-01`, `API-CAT-02`

### US-02 : Chercher un produit par mot-clé

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite chercher un produit par mot-clé\
Afin de trouver vite ce que je cherche.

**Description**

- La recherche porte sur le nom, la description, la catégorie et la référence du produit. Le nom et la catégorie sont cherchés en anglais, la langue des données du catalogue.
- Elle ne tient pas compte des majuscules, ni des espaces au début et à la fin.
- Si le champ est vide, aucun filtre n'est appliqué selon ce critère.
- La recherche se combine avec les filtres : un produit doit respecter tous les critères.

**Détail des champs**

- **Rechercher :** texte, facultatif, 100 caractères au maximum, vide par défaut.

**Affichage**

- Les résultats s'affichent sur la même page, après un clic sur « Appliquer » ou la touche Entrée.
- Le nombre de produits trouvés s'affiche au-dessus des cartes.
- Le mot recherché reste visible dans le champ.

**Critères d'acceptation**

**Scénario 1 – Recherche sans mot-clé** (`US-02-S1`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il laisse le champ « Rechercher » vide et clique sur « Appliquer »\
ALORS « 18 produit(s) » s'affiche : tout le catalogue est proposé

**Scénario 2 – Mot-clé en majuscules, avec des espaces** (`US-02-S2`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il cherche « HANDBOOK » en ajoutant un espace avant et après le mot\
ALORS un seul produit s'affiche : « Practical QA Handbook »

**Scénario 3 – Recherche par référence** (`US-02-S3`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il cherche « SKU-1002 »\
ALORS un seul produit s'affiche : « 4K Action Camera »

**Scénario 4 – Mot-clé et catégorie** (`US-02-S4`)

ÉTANT DONNÉ un visiteur qui a choisi la catégorie « Livres »\
QUAND il cherche « wireless »\
ALORS « Aucun produit trouvé » s'affiche, car le produit « Wireless Headphones » n'est pas un livre

**Scénario 5 – Aucun résultat** (`US-02-S5`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il cherche « zzz »\
ALORS « Aucun produit trouvé » s'affiche\
ET aucune carte n'est visible

**Scénario 6 – Mot-clé trop long** (`US-02-S6`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il cherche un texte de 101 caractères\
ALORS « Certains champs sont invalides. Recherche : 100 caractères au maximum. » s'affiche

**Référence :** [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue), règle `ENG-CAT-03`

### US-03 : Consulter la fiche d'un produit

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite consulter la fiche d'un produit\
Afin de décider de l'acheter.

**Description**

- La fiche présente un seul produit, sans connexion.
- Le paiement en 3 et 4 fois est simulé si le prix est compris entre 100 € et 2 000 €.
- Un produit en rupture propose une alerte à la place du bouton d'ajout au panier (voir US-46).
- Un produit inconnu ou désactivé n'est pas consultable par un client.

**Affichage**

- La fiche montre l'image, le nom, la description, la référence, la catégorie, le taux de TVA, le prix, le stock et les avis.

**Critères d'acceptation**

**Scénario 1 – Fiche complète** (`US-03-S1`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il ouvre « Practical QA Handbook »\
ALORS la fiche affiche le prix 24,90 €, « En stock » et la catégorie « Livres »

**Scénario 2 – Paiement en plusieurs fois** (`US-03-S2`)

ÉTANT DONNÉ un produit à 129,99 €, « 4K Action Camera »\
QUAND le visiteur ouvre sa fiche\
ALORS les échéances en 3 fois et en 4 fois s'affichent

**Scénario 3 – Prix sous le minimum du paiement en plusieurs fois** (`US-03-S3`)

ÉTANT DONNÉ un produit à 89,99 €, « Mechanical Keyboard »\
QUAND le visiteur ouvre sa fiche\
ALORS aucune échéance n'est affichée

**Scénario 4 – Produit en rupture** (`US-03-S4`)

ÉTANT DONNÉ le produit « Aroma Diffuser », avec un stock de 0\
QUAND le visiteur ouvre sa fiche\
ALORS « Rupture de stock » s'affiche\
ET le bouton « Ajouter au panier » est absent

**Scénario 5 – Produit inconnu** (`US-03-S5`)

ÉTANT DONNÉ un visiteur\
QUAND il ouvre l'adresse `#/products/999`\
ALORS « Ce produit n'existe pas ou n'est plus disponible. » s'affiche

**Scénario 6 – Taux de TVA en français** (`US-03-S6`)

ÉTANT DONNÉ la boutique en français\
QUAND le visiteur ouvre la fiche « Practical QA Handbook »\
ALORS le taux de TVA affiché est « 5,5 % », avec une virgule\
_Écart connu : EC-38_

**Référence :** [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit), règles `WEB-PDP-01`, `WEB-PDP-03`, `RG-PROD-01`

### US-04 : Ajouter un produit à mon panier

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite ajouter un produit à mon panier\
Afin de préparer ma commande.

**Description**

- L'ajout est possible depuis une carte de la boutique (1 unité) ou depuis la fiche (quantité au choix).
- Le panier contient au maximum 20 unités d'un même produit, dans la limite du stock.
- Ajouter un produit déjà présent augmente sa quantité.
- L'ajout ne demande pas de compte.

**Détail des champs**

- **Quantité (sur la fiche) :** nombre entier, obligatoire, de 1 à 20 et dans la limite du stock, 1 par défaut.

**Affichage**

- Un message confirme l'ajout.
- Le compteur du menu « Panier » indique le nombre total d'articles.

**Critères d'acceptation**

**Scénario 1 – Ajout depuis la boutique** (`US-04-S1`)

ÉTANT DONNÉ un visiteur avec un panier vide\
QUAND il clique sur « Ajouter au panier » sur la carte « 4K Action Camera »\
ALORS « 4K Action Camera ajouté au panier. » s'affiche\
ET le compteur du panier indique 1

**Scénario 2 – Ajout de plusieurs unités depuis la fiche** (`US-04-S2`)

ÉTANT DONNÉ un visiteur sur la fiche « Automation Patterns »\
QUAND il saisit la quantité 3 et clique sur « Ajouter au panier »\
ALORS le compteur du panier indique 3

**Scénario 3 – Ajout au-dessus du stock** (`US-04-S3`)

ÉTANT DONNÉ « 4K Action Camera » avec un stock de 3, et 3 unités déjà dans le panier\
QUAND le visiteur ajoute 1 unité\
ALORS « Stock insuffisant pour 4K Action Camera. » s'affiche\
ET le compteur du panier indique toujours 3

**Scénario 4 – Ajout au-dessus de 20 unités** (`US-04-S4`)

ÉTANT DONNÉ 20 unités de « Phone Stand » dans le panier, pour un stock de 60\
QUAND le visiteur ajoute 1 unité\
ALORS « Stock insuffisant pour Phone Stand. » s'affiche\
ET le compteur du panier indique toujours 20

**Scénario 5 – Produit épuisé sur la boutique** (`US-04-S5`)

ÉTANT DONNÉ le produit « Aroma Diffuser », avec un stock de 0\
QUAND le visiteur voit sa carte\
ALORS le bouton « Ajouter au panier » est désactivé

**Référence :** [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit), règles `WEB-PDP-01`, `RG-PROD-01`

### US-05 : Changer les quantités et retirer un article

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite changer les quantités et retirer un article\
Afin d'ajuster mon panier.

**Description**

- Chaque changement de quantité recalcule le total.
- La quantité 0 retire le produit.
- Si une quantité dépasse le stock, le total n'est plus calculé et la commande est bloquée.
- Un changement fait dans un onglet est visible dans les autres onglets.

**Détail des champs**

- **Quantité :** nombre entier, obligatoire, de 0 à 20.

**Affichage**

- Chaque ligne montre le produit, le prix unitaire, la quantité et le total de la ligne.
- Un panier vide affiche « Votre panier est vide » et un lien vers la boutique.

**Critères d'acceptation**

**Scénario 1 – Augmenter une quantité** (`US-05-S1`)

ÉTANT DONNÉ un panier avec 1 « Automation Patterns » à 32,90 €\
QUAND le visiteur passe la quantité à 2\
ALORS le total des articles passe à 65,80 €

**Scénario 2 – Retirer un article** (`US-05-S2`)

ÉTANT DONNÉ un panier avec un seul produit\
QUAND le visiteur clique sur « Retirer »\
ALORS « Votre panier est vide » s'affiche

**Scénario 3 – Quantité à zéro** (`US-05-S3`)

ÉTANT DONNÉ un panier avec « Automation Patterns » et « Phone Stand »\
QUAND le visiteur passe la quantité de « Phone Stand » à 0\
ALORS seule la ligne « Automation Patterns » reste

**Scénario 4 – Quantité invalide** (`US-05-S4`)

ÉTANT DONNÉ un panier avec 1 « Phone Stand »\
QUAND le visiteur saisit 21\
ALORS « Saisissez une quantité entière entre 0 et 20. » s'affiche\
ET la quantité enregistrée reste 1

**Scénario 5 – Quantité au-dessus du stock** (`US-05-S5`)

ÉTANT DONNÉ un panier avec « 4K Action Camera », dont le stock est de 3\
QUAND le visiteur saisit 4\
ALORS « Stock insuffisant (3 disponible(s)). Réduisez la quantité. » s'affiche\
ET aucun total n'est affiché

**Scénario 6 – Commande bloquée au clavier** (`US-05-S6`)

ÉTANT DONNÉ un panier dont le total n'est pas disponible\
QUAND le visiteur active « Passer la commande » au clavier\
ALORS la commande ne s'ouvre pas\
_Écart connu : EC-22_

**Référence :** [EF-PANIER-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-01--gérer-son-panier), règles `ENG-QUOTE-01`, `WEB-CART-02`, `WEB-CART-05`

### US-06 : Connaître le total avec la livraison et la TVA

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite connaître le total avec la livraison et la TVA\
Afin de savoir ce que je vais payer.

**Description**

- Tous les prix affichés comprennent la TVA.
- La TVA est de 5,5 % pour les livres et de 20 % pour les autres produits.
- Pour chaque taux, le montant hors taxes et la TVA redonnent exactement le montant TTC.
- Le total est le même au panier et pendant toute la commande, tant que rien ne change.

**Affichage**

- Le récapitulatif montre les articles, la remise s'il y en a une, la livraison, le total TTC, le total HT et la TVA par taux.
- Il indique aussi les points de fidélité à gagner.

**Critères d'acceptation**

**Scénario 1 – Panier avec deux taux de TVA** (`US-06-S1`)

ÉTANT DONNÉ un panier avec 2 « Practical QA Handbook » et 1 « Wireless Headphones », livré en France\
QUAND le visiteur ouvre le panier\
ALORS le total TTC est 129,79 € et le total HT 113,86 €\
ET la TVA est de 13,33 € à 20 % et de 2,60 € à 5,5 %

**Scénario 2 – Livraison payante ajoutée au total** (`US-06-S2`)

ÉTANT DONNÉ un panier avec 1 « Automation Patterns » à 32,90 €\
QUAND le visiteur ouvre le panier\
ALORS la livraison est de 4,90 € et le total TTC de 37,80 €

**Scénario 3 – Seuil de livraison offerte** (`US-06-S3`)

ÉTANT DONNÉ un panier avec 1 « Gaming Mouse » à 49,99 €, puis un panier avec 1 « Smart Speaker » à 59,99 €\
QUAND le visiteur compare les deux récapitulatifs\
ALORS la livraison coûte 4,90 € pour le premier\
ET elle est « Offerte » pour le second, car il dépasse 50 €

**Scénario 4 – Prix modifié pendant la visite** (`US-06-S4`)

ÉTANT DONNÉ un panier avec 1 « Automation Patterns », dont l'administrateur vient de passer le prix à 40,00 €\
QUAND le visiteur ouvre le panier\
ALORS le nouveau prix de 40,00 € est utilisé

**Référence :** [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total), règles `ENG-VAT-01`, `ENG-VAT-02`, `ENG-VAT-03`, `ENG-MONEY-01`, `ENG-MONEY-02`, `WEB-CART-01`, `API-CHK-01`

### US-07 : Créer un compte

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite créer un compte\
Afin de pouvoir commander.

**Description**

- L'inscription ouvre aussitôt la session.
- L'identifiant et l'e-mail sont uniques, sans tenir compte des majuscules.
- Les conditions d'utilisation doivent être acceptées. La newsletter est facultative et n'est jamais cochée d'avance.
- Si un champ est refusé, le compte n'est pas créé et la saisie est gardée.

**Détail des champs**

- **Prénom, Nom :** texte, obligatoires, de 1 à 60 caractères.
- **E-mail :** adresse au format `nom@exemple.fr`, obligatoire, 254 caractères au maximum.
- **Identifiant :** obligatoire, de 3 à 32 lettres, chiffres, « _ », « . » ou « - ».
- **Mot de passe :** obligatoire, de 8 à 128 caractères, avec au moins une lettre et un chiffre.
- **Confirmer le mot de passe :** obligatoire, identique au mot de passe.
- **Conditions d'utilisation :** case obligatoire. **Newsletter :** case facultative.

**Affichage**

- Le message d'erreur nomme chaque champ à corriger. Le premier champ fautif est marqué et reçoit le curseur.

**Critères d'acceptation**

**Scénario 1 – Inscription valide** (`US-07-S1`)

ÉTANT DONNÉ un visiteur sur « Créer un compte »\
QUAND il remplit tous les champs avec des valeurs valides et envoie le formulaire\
ALORS « Compte créé, vous êtes connecté(e). » s'affiche\
ET son identifiant apparaît dans l'en-tête

**Scénario 2 – Mot de passe sans chiffre** (`US-07-S2`)

ÉTANT DONNÉ un visiteur qui remplit le formulaire avec le mot de passe « abcdefgh »\
QUAND il envoie le formulaire\
ALORS « Certains champs sont invalides. Mot de passe : 8 caractères minimum, dont une lettre et un chiffre. » s'affiche\
ET les autres champs sont encore remplis

**Scénario 3 – Mot de passe à la limite** (`US-07-S3`)

ÉTANT DONNÉ un visiteur qui remplit le formulaire avec le mot de passe « abcdefg1 », de 8 caractères\
QUAND il envoie le formulaire\
ALORS le compte est créé

**Scénario 4 – Confirmation différente** (`US-07-S4`)

ÉTANT DONNÉ un visiteur dont la confirmation ne correspond pas au mot de passe\
QUAND il envoie le formulaire\
ALORS « Certains champs sont invalides. Confirmation : saisissez le même mot de passe. » s'affiche

**Scénario 5 – Identifiant déjà pris** (`US-07-S5`)

ÉTANT DONNÉ que le compte `standard_user` existe\
QUAND un visiteur s'inscrit avec l'identifiant « Standard_User »\
ALORS « Cet identifiant existe déjà. Choisissez-en un autre. » s'affiche

**Scénario 6 – E-mail déjà utilisé** (`US-07-S6`)

ÉTANT DONNÉ que l'adresse `standard.user@example.test` appartient à un compte\
QUAND un visiteur s'inscrit avec cette adresse\
ALORS « Cet e-mail est déjà utilisé. Connectez-vous ou utilisez-en un autre. » s'affiche

**Référence :** [EF-COMPTE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-01--créer-un-compte), règles `API-AUTH-01`, `API-AUTH-02`, `WEB-ACC-02`, `WEB-FORM-01`

### US-08 : Me connecter et me déconnecter

**Priorité :** P1

**Résumé**

En tant que client,\
Je souhaite me connecter et me déconnecter\
Afin de retrouver et protéger mon compte.

**Description**

- Après la connexion, le client revient à la page protégée qu'il voulait ouvrir, sinon à la boutique.
- Un identifiant inconnu et un mauvais mot de passe affichent le même message.
- 5 mots de passe faux bloquent le compte pendant 15 minutes.
- La session dure 8 heures.

**Détail des champs**

- **Identifiant :** texte, obligatoire, de 1 à 64 caractères, majuscules ou minuscules.
- **Mot de passe :** obligatoire, de 1 à 128 caractères.

**Affichage**

- Une fois connecté, l'en-tête affiche « Se déconnecter » suivi de l'identifiant.

**Critères d'acceptation**

**Scénario 1 – Connexion réussie** (`US-08-S1`)

ÉTANT DONNÉ un visiteur sur « Connexion »\
QUAND il se connecte avec `standard_user` et `demo123`\
ALORS « Bienvenue Ada ! » s'affiche\
ET la boutique s'ouvre

**Scénario 2 – Retour à la page demandée** (`US-08-S2`)

ÉTANT DONNÉ un visiteur qui a ouvert « Mes commandes » et qui a été envoyé à la connexion\
QUAND il se connecte\
ALORS la page « Mes commandes » s'ouvre

**Scénario 3 – Mauvais mot de passe** (`US-08-S3`)

ÉTANT DONNÉ un visiteur sur « Connexion »\
QUAND il se connecte avec `standard_user` et un mot de passe faux\
ALORS « Identifiant ou mot de passe incorrect. Vérifiez votre saisie. » s'affiche

**Scénario 4 – Compte bloqué après 5 échecs** (`US-08-S4`)

ÉTANT DONNÉ 5 mots de passe faux saisis pour `premium_user`\
QUAND le client saisit le bon mot de passe\
ALORS « Trop de tentatives. Réessayez dans 15 minutes. » s'affiche

**Scénario 5 – Fin du blocage** (`US-08-S5`)

ÉTANT DONNÉ `premium_user` bloqué depuis 15 minutes\
QUAND le client saisit le bon mot de passe\
ALORS la connexion réussit

**Scénario 6 – Compte verrouillé** (`US-08-S6`)

ÉTANT DONNÉ un visiteur sur « Connexion »\
QUAND il se connecte avec `locked_user` et `demo123`\
ALORS « Ce compte est verrouillé. Utilisez un autre compte de démo. » s'affiche

**Scénario 7 – Déconnexion** (`US-08-S7`)

ÉTANT DONNÉ un client connecté\
QUAND il clique sur « Se déconnecter »\
ALORS la page « Connexion » s'affiche\
ET « Mes commandes » demande à nouveau de se connecter

**Scénario 8 – Session expirée** (`US-08-S8`)

ÉTANT DONNÉ un client connecté à 10:00\
QUAND il ouvre « Mes commandes » à 18:00\
ALORS « Connectez-vous pour continuer. » s'affiche

**Référence :** [EF-COMPTE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-02--se-connecter-et-se-déconnecter), règles `API-AUTH-03`, `API-AUTH-04`, `WEB-ACC-01`

### US-09 : Commander en 4 étapes, puis recevoir une confirmation

**Priorité :** P1

**Résumé**

En tant que client,\
Je souhaite commander en 4 étapes, puis recevoir une confirmation\
Afin d'acheter mon panier.

**Description**

- Commander demande un compte et un panier non vide.
- Les 4 étapes sont : Adresse, Livraison et avantages, Paiement, Vérification. « Retour » ramène à l'étape précédente sans perdre la saisie validée.
- L'adresse est préremplie avec celle du profil.
- Le total affiché est valable 15 minutes. S'il change ou expire, le client doit valider à nouveau.
- Un double clic ne crée jamais deux commandes et ne saute jamais une étape.
- La commande réserve aussitôt le stock.

**Détail des champs**

- **Prénom, Nom, Ville :** texte, obligatoires, de 1 à 60 caractères.
- **Adresse :** texte, obligatoire, de 3 à 120 caractères.
- **Code postal :** obligatoire, de 3 à 12 lettres, chiffres, espaces ou tirets.
- **Pays :** liste de 11 pays, obligatoire, celui du profil par défaut.

**Affichage**

- Le récapitulatif du total reste visible à chaque étape.
- La confirmation affiche le numéro de commande, la période de livraison et les points à venir.

**Critères d'acceptation**

**Scénario 1 – Commande complète** (`US-09-S1`)

ÉTANT DONNÉ `standard_user` avec 1 « Automation Patterns » dans le panier\
QUAND il valide les 4 étapes avec la carte 4242 4242 4242 4242\
ALORS « Commande confirmée » s'affiche avec un numéro\
ET le panier est vide\
ET le stock du produit baisse de 1

**Scénario 2 – Visiteur non connecté** (`US-09-S2`)

ÉTANT DONNÉ un visiteur avec un article dans le panier\
QUAND il clique sur « Passer la commande »\
ALORS la page « Connexion » s'affiche

**Scénario 3 – Champ invalide à l'étape Adresse** (`US-09-S3`)

ÉTANT DONNÉ un client à l'étape Adresse, avec un code postal de 2 caractères\
QUAND il clique sur « Continuer »\
ALORS « Complétez tous les champs obligatoires. Code postal : 3 à 12 lettres, chiffres, espaces ou tirets. » s'affiche\
ET l'étape Adresse reste affichée

**Scénario 4 – Prix modifié avant la validation** (`US-09-S4`)

ÉTANT DONNÉ un client à l'étape Vérification, avec un total de 37,80 €, et un prix que l'administrateur vient de passer à 99,90 €\
QUAND il clique sur « Commander avec obligation de paiement »\
ALORS « Les prix ont changé (nouveau total : 99,90 €). Vérifiez votre panier. » s'affiche\
ET aucune commande n'est créée avant un nouveau clic

**Scénario 5 – Total expiré** (`US-09-S5`)

ÉTANT DONNÉ un client à l'étape Vérification depuis 15 minutes\
QUAND il clique sur « Commander avec obligation de paiement »\
ALORS « Le devis a expiré (15 minutes). Vérifiez votre panier puis recommencez. » s'affiche\
ET aucune commande n'est créée

**Scénario 6 – Double clic sur « Commander »** (`US-09-S6`)

ÉTANT DONNÉ un client à l'étape Vérification\
QUAND il double-clique sur « Commander avec obligation de paiement »\
ALORS une seule commande est créée

**Scénario 7 – Double clic à l'étape Paiement** (`US-09-S7`)

ÉTANT DONNÉ un client à l'étape Paiement, avec une carte saisie\
QUAND il double-clique sur « Continuer »\
ALORS l'étape Vérification s'affiche\
ET aucune commande n'est créée

**Scénario 8 – Panier vide** (`US-09-S8`)

ÉTANT DONNÉ un client connecté avec un panier vide\
QUAND il ouvre l'adresse `#/checkout`\
ALORS « Votre panier est vide » s'affiche

**Référence :** [EF-CMD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cmd-01--passer-une-commande), règles `WEB-CHK-01` à `WEB-CHK-06`, `API-CHK-03`, `API-CHK-04`, `RG-CMD-01`

### US-10 : Payer par carte de test ou à la livraison

**Priorité :** P1

**Résumé**

En tant que client,\
Je souhaite payer par carte de test ou à la livraison\
Afin de régler ma commande.

**Description**

- Deux moyens de paiement existent : « Carte de test » et « Paiement à la livraison ».
- Le paiement est simulé au moment de la commande, à la dernière étape.
- Seules 4 cartes de test sont reconnues. Tout autre numéro est refusé.
- Seuls les 4 derniers chiffres de la carte sont gardés.

**Détail des champs**

- **Moyen de paiement :** liste, obligatoire, « Carte de test » par défaut.
- **Numéro de carte de test :** obligatoire pour une carte, 23 caractères au maximum, espaces et tirets acceptés.

**Affichage**

- Un refus affiche un message et laisse le client à l'étape Vérification. Il peut revenir changer de carte.

**Critères d'acceptation**

**Scénario 1 – Carte acceptée** (`US-10-S1`)

ÉTANT DONNÉ un client à l'étape Vérification, avec la carte 4242 4242 4242 4242\
QUAND il valide la commande\
ALORS « Commande confirmée » s'affiche

**Scénario 2 – Carte refusée** (`US-10-S2`)

ÉTANT DONNÉ un client à l'étape Vérification, avec la carte 4000 0000 0000 0002\
QUAND il valide la commande\
ALORS « Paiement refusé par la banque (fictive). Essayez une autre carte. » s'affiche\
ET aucune commande n'est créée et le stock ne change pas

**Scénario 3 – Carte expirée** (`US-10-S3`)

ÉTANT DONNÉ un client à l'étape Vérification, avec la carte 4000 0000 0000 0069\
QUAND il valide la commande\
ALORS « Carte expirée. Utilisez une autre carte de test. » s'affiche

**Scénario 4 – Panne du paiement** (`US-10-S4`)

ÉTANT DONNÉ un client à l'étape Vérification, avec la carte 4000 0000 0000 0119\
QUAND il valide la commande\
ALORS « Erreur technique du prestataire de paiement. Réessayez dans un instant. » s'affiche

**Scénario 5 – Carte inconnue** (`US-10-S5`)

ÉTANT DONNÉ un client à l'étape Vérification, avec la carte 1234 5678 9012 3456\
QUAND il valide la commande\
ALORS « Numéro refusé. Utilisez une carte de test documentée (4242 4242 4242 4242). » s'affiche

**Scénario 6 – Paiement à la livraison** (`US-10-S6`)

ÉTANT DONNÉ un client qui a choisi « Paiement à la livraison », sans numéro de carte\
QUAND il valide la commande\
ALORS « Commande confirmée » s'affiche

**Scénario 7 – Champs de carte inutiles** (`US-10-S7`)

ÉTANT DONNÉ un client à l'étape Paiement\
QUAND il choisit « Paiement à la livraison »\
ALORS le numéro de carte et le paiement en plusieurs fois ne sont plus proposés\
_Écart connu : EC-19_

**Référence :** [EF-PAIE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-paie-01--payer-sa-commande), règle `API-CHK-05`

### US-11 : Consulter mes commandes et leur statut

**Priorité :** P1

**Résumé**

En tant que client,\
Je souhaite consulter mes commandes et leur statut\
Afin de suivre mes achats.

**Description**

- Un client voit seulement ses propres commandes.
- Les commandes vont de la plus récente à la plus ancienne.
- Une commande a un statut parmi 6 : « En préparation », « Expédiée », « Livrée », « Annulée », « Retour demandé » et « Remboursée ».

**Affichage**

- La liste montre le numéro, la date, le total TTC, le statut et les actions possibles.
- Le détail montre les articles, l'adresse, la livraison, les échéances et les totaux.

**Critères d'acceptation**

**Scénario 1 – Liste des commandes** (`US-11-S1`)

ÉTANT DONNÉ `standard_user` avec 6 commandes (scénario `order-history`)\
QUAND il ouvre « Mes commandes »\
ALORS 6 commandes s'affichent\
ET la première est « ORD-HIST-0006 », la plus récente

**Scénario 2 – Détail d'une commande** (`US-11-S2`)

ÉTANT DONNÉ la même liste\
QUAND le client ouvre la commande « ORD-HIST-0003 »\
ALORS le statut « Livrée », la date de livraison du 29 septembre 2026 et le total de 129,79 € s'affichent

**Scénario 3 – Commande d'un autre client** (`US-11-S3`)

ÉTANT DONNÉ une commande de `standard_user`\
QUAND `premium_user` ouvre l'adresse de cette commande\
ALORS « Commande introuvable. » s'affiche

**Scénario 4 – Aucune commande** (`US-11-S4`)

ÉTANT DONNÉ un client qui n'a jamais commandé\
QUAND il ouvre « Mes commandes »\
ALORS « Aucune commande » s'affiche

**Référence :** [EF-SUIVI-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-01--consulter-ses-commandes-et-ses-factures), règles `API-ORD-01`, `WEB-ORD-01`, `WEB-ORD-02`

## P2 : importante

### US-12 : Filtrer les produits par catégorie, prix, note et disponibilité

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite filtrer les produits par catégorie, prix, note et disponibilité\
Afin de réduire la liste.

**Description**

- Chaque filtre est facultatif. Un filtre vide ne retire aucun produit.
- Les filtres se combinent : un produit doit respecter tous les critères choisis.
- Le filtre de prix utilise le prix promotionnel.
- Changer la catégorie ou la note filtre aussitôt. Les prix et la case « En stock uniquement » attendent le bouton « Appliquer ».

**Détail des champs**

- **Catégorie :** liste, 7 catégories, « Toutes » par défaut.
- **Prix min. (€), Prix max. (€) :** nombres à partir de 0, vides par défaut.
- **Note :** liste, « Toutes les notes », 3+, 4+ ou 4,5+.
- **En stock uniquement :** case, non cochée par défaut.

**Affichage**

- Le nombre de produits trouvés est mis à jour.
- « Réinitialiser les filtres » vide la recherche et les filtres, et garde le tri et le nombre par page.

**Critères d'acceptation**

**Scénario 1 – Filtrer par catégorie** (`US-12-S1`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il choisit la catégorie « Livres »\
ALORS 2 produits s'affichent : « Automation Patterns » et « Practical QA Handbook »

**Scénario 2 – Filtrer par prix promotionnel** (`US-12-S2`)

ÉTANT DONNÉ « Wireless Headphones » à 79,99 € au lieu de 99,99 €\
QUAND le visiteur filtre avec un prix maximum de 80 € et un prix minimum de 79 €\
ALORS « Wireless Headphones » s'affiche

**Scénario 3 – Produits en stock seulement** (`US-12-S3`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il coche « En stock uniquement » et clique sur « Appliquer »\
ALORS « 17 produit(s) » s'affiche\
ET « Aroma Diffuser », épuisé, n'est plus proposé

**Scénario 4 – Plusieurs filtres** (`US-12-S4`)

ÉTANT DONNÉ un visiteur qui a choisi la catégorie « Électronique »\
QUAND il ajoute un prix maximum de 60 €\
ALORS un seul produit s'affiche : « Smart Speaker »

**Scénario 5 – Aucun résultat** (`US-12-S5`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il filtre avec un prix minimum de 10 000 €\
ALORS « Aucun produit trouvé » s'affiche

**Scénario 6 – Réinitialiser les filtres** (`US-12-S6`)

ÉTANT DONNÉ un visiteur qui a choisi la catégorie « Livres » et le tri « Prix croissant »\
QUAND il clique sur « Réinitialiser les filtres »\
ALORS « 18 produit(s) » s'affiche\
ET le tri « Prix croissant » est gardé

**Référence :** [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue), règles `ENG-CAT-03`, `API-CAT-01`, `WEB-CAT-02`

### US-13 : Trier les produits par nom, prix, note ou nouveauté

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite trier les produits par nom, prix, note ou nouveauté\
Afin de voir d'abord ce qui m'intéresse.

**Description**

- 6 tris existent : « Nom (A → Z) », « Nom (Z → A) », « Prix croissant », « Prix décroissant », « Mieux notés » et « Nouveautés ».
- Le tri par prix utilise le prix promotionnel.
- Le tri s'applique à tout le catalogue, pas seulement à la page affichée.

**Détail des champs**

- **Trier par :** liste, obligatoire, « Nom (A → Z) » par défaut.

**Affichage**

- Les cartes sont réordonnées dès le choix dans la liste.

**Critères d'acceptation**

**Scénario 1 – Tri par défaut** (`US-13-S1`)

ÉTANT DONNÉ un visiteur\
QUAND il ouvre la boutique\
ALORS le tri « Nom (A → Z) » est choisi et la première carte est « 4K Action Camera »

**Scénario 2 – Prix croissant** (`US-13-S2`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il choisit « Prix croissant »\
ALORS la première carte est « Phone Stand », à 14,99 €

**Scénario 3 – Prix décroissant** (`US-13-S3`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il choisit « Prix décroissant »\
ALORS la première carte est « Ergonomic Chair », à 199,99 €

**Scénario 4 – Mieux notés** (`US-13-S4`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il choisit « Mieux notés »\
ALORS chaque carte a une note inférieure ou égale à celle de la carte précédente

**Scénario 5 – Tri et filtre combinés** (`US-13-S5`)

ÉTANT DONNÉ un visiteur qui a choisi la catégorie « Livres »\
QUAND il choisit « Prix croissant »\
ALORS « Practical QA Handbook » précède « Automation Patterns »

**Référence :** [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue), règles `ENG-CAT-03`, `API-CAT-01`

### US-14 : Appliquer un code promo

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite appliquer un code promo\
Afin de payer moins cher.

**Description**

- Un seul code s'applique par commande.
- Le code est accepté en majuscules ou en minuscules, et gardé jusqu'à la commande.
- `WELCOME10` retire 10 % des articles. `SAVE20` retire 20 € dès 100 € d'articles. `FREESHIP` offre la livraison dans la limite du tarif standard.
- Le minimum d'achat se mesure après les promotions et hors livraison.
- Un code refusé ne change pas le total.

**Détail des champs**

- **Code promo :** texte, facultatif, 32 caractères au maximum.

**Affichage**

- La remise a sa propre ligne dans le récapitulatif.
- Un bouton « Retirer » suivi du code permet de l'enlever.

**Critères d'acceptation**

**Scénario 1 – Remise de 10 %** (`US-14-S1`)

ÉTANT DONNÉ un panier de 129,79 €, avec 2 « Practical QA Handbook » et 1 « Wireless Headphones »\
QUAND le visiteur applique « welcome10 »\
ALORS « Code WELCOME10 appliqué. » s'affiche\
ET la remise est de 12,98 € et le total de 116,81 €

**Scénario 2 – Minimum non atteint d'un centime** (`US-14-S2`)

ÉTANT DONNÉ un panier de 99,98 €, avec 2 « Gaming Mouse »\
QUAND le visiteur applique « SAVE20 »\
ALORS « Ce code nécessite 100,00 € d'achats. » s'affiche\
ET le total ne change pas

**Scénario 3 – Minimum dépassé** (`US-14-S3`)

ÉTANT DONNÉ un panier avec 1 « 4K Action Camera » à 129,99 €\
QUAND le visiteur applique « SAVE20 »\
ALORS la remise est de 20,00 € et le total de 109,99 €

**Scénario 4 – Livraison offerte en express** (`US-14-S4`)

ÉTANT DONNÉ un panier avec 1 « Automation Patterns », livré en express en France pour 12,90 €\
QUAND le visiteur applique « FREESHIP »\
ALORS la livraison passe à 8,00 €, car seul le tarif standard de 4,90 € est offert\
ET le total est de 40,90 €

**Scénario 5 – Code expiré** (`US-14-S5`)

ÉTANT DONNÉ un panier avec un article\
QUAND le visiteur applique « OLD5 »\
ALORS « Ce code promo a expiré. » s'affiche

**Scénario 6 – Code inconnu** (`US-14-S6`)

ÉTANT DONNÉ un panier avec un article\
QUAND le visiteur applique « NOEL »\
ALORS « Code promo inconnu. Vérifiez l'orthographe. » s'affiche

**Scénario 7 – Retirer un code** (`US-14-S7`)

ÉTANT DONNÉ un panier de 129,79 € avec le code « WELCOME10 » appliqué\
QUAND le visiteur clique sur « Retirer WELCOME10 »\
ALORS le total revient à 129,79 €

**Référence :** [EF-PANIER-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-02--utiliser-un-code-promo), règles `ENG-DISC-01` à `ENG-DISC-06`

### US-15 : Choisir le mode et le pays de livraison

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite choisir le mode et le pays de livraison\
Afin d'adapter le prix et le délai.

**Description**

- 3 modes existent : standard, express et retrait en magasin.
- Le tarif dépend du mode, de la zone (France et Monaco, Union européenne, reste du monde) et du poids.
- Le premier kilogramme est inclus. Chaque kilogramme entamé ensuite est facturé.
- La livraison standard est offerte en France dès 50 € d'articles, remises déduites.
- Le retrait est gratuit et possible seulement en France et à Monaco.

**Détail des champs**

- **Livraison :** liste, obligatoire, standard par défaut.
- **Pays de livraison :** liste de 11 pays, obligatoire, France par défaut.

**Affichage**

- Le total est recalculé dès qu'un choix change, au panier comme à l'étape Livraison.

**Critères d'acceptation**

**Scénario 1 – Livraison en Allemagne** (`US-15-S1`)

ÉTANT DONNÉ un panier avec 1 « Automation Patterns », de 550 g\
QUAND le visiteur choisit l'Allemagne en livraison standard\
ALORS la livraison coûte 9,90 €

**Scénario 2 – Article lourd** (`US-15-S2`)

ÉTANT DONNÉ un panier avec 1 « Ergonomic Chair », de 15 kg\
QUAND le visiteur choisit la Belgique en livraison standard\
ALORS la livraison coûte 37,90 €, soit 9,90 € et 14 kg à 2,00 €\
ET le total est de 237,89 €

**Scénario 3 – Livraison express** (`US-15-S3`)

ÉTANT DONNÉ un panier avec 1 « Automation Patterns », livré en France\
QUAND le visiteur choisit la livraison express\
ALORS la livraison coûte 12,90 €

**Scénario 4 – Retrait en magasin** (`US-15-S4`)

ÉTANT DONNÉ un panier avec 1 « Automation Patterns », livré en France\
QUAND le visiteur choisit le retrait en magasin\
ALORS la livraison est « Offerte »

**Scénario 5 – Retrait impossible à l'étranger** (`US-15-S5`)

ÉTANT DONNÉ un panier avec le retrait en magasin\
QUAND le visiteur choisit l'Allemagne\
ALORS « Ce mode de livraison n'est pas disponible pour ce pays. Choisissez-en un autre. » s'affiche\
ET aucun total n'est affiché

**Scénario 6 – Pays repris de l'adresse** (`US-15-S6`)

ÉTANT DONNÉ un client qui a choisi l'Allemagne à l'étape Adresse\
QUAND il arrive à l'étape Livraison\
ALORS le pays affiché est « Allemagne »\
ET le tarif est celui de l'Allemagne

**Référence :** [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total), règles `ENG-SHIP-01`, `ENG-SHIP-02`

### US-16 : Connaître la période de livraison avant de commander

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite connaître la période de livraison avant de commander\
Afin de savoir quand je serai livré.

**Description**

- La période se compte en jours ouvrés, à partir de la date de commande en heure de Paris.
- Les samedis, les dimanches et les 11 jours fériés français ne sont pas des jours ouvrés.
- En France : 3 à 5 jours en standard, 1 à 2 jours en express. Dans l'Union européenne : 5 à 8 et 2 à 3 jours. Dans le reste du monde : 8 à 15 et 4 à 6 jours.

**Affichage**

- La période s'affiche au panier, à l'étape Livraison, puis dans la confirmation et le détail de la commande.

**Critères d'acceptation**

**Scénario 1 – Livraison standard en France** (`US-16-S1`)

ÉTANT DONNÉ un panier préparé le lundi 12 octobre 2026\
QUAND le visiteur choisit la livraison standard en France\
ALORS « Livraison estimée entre le 15 octobre 2026 et le 19 octobre 2026 (jours ouvrés). » s'affiche

**Scénario 2 – Livraison express en France** (`US-16-S2`)

ÉTANT DONNÉ un panier préparé le lundi 12 octobre 2026\
QUAND le visiteur choisit la livraison express\
ALORS la période va du 13 octobre 2026 au 14 octobre 2026

**Scénario 3 – Jour férié pendant la livraison** (`US-16-S3`)

ÉTANT DONNÉ un panier préparé le vendredi 22 mai 2026, avant le lundi de Pentecôte\
QUAND le visiteur choisit la livraison standard en France\
ALORS la période va du 28 mai 2026 au 01 juin 2026

**Scénario 4 – Livraison en Allemagne** (`US-16-S4`)

ÉTANT DONNÉ un panier préparé le lundi 12 octobre 2026\
QUAND le visiteur choisit l'Allemagne en livraison standard\
ALORS la période va du 19 octobre 2026 au 22 octobre 2026

**Scénario 5 – Délai annoncé dans la liste des modes** (`US-16-S5`)

ÉTANT DONNÉ un panier livré en Allemagne\
QUAND le visiteur ouvre la liste « Livraison »\
ALORS le délai annoncé pour le mode standard est de 5 à 8 jours ouvrés\
_Écart connu : EC-15_

**Référence :** [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total), règles `ENG-SHIP-03`, `ENG-SHIP-04`, `ENG-TIME-01`

### US-17 : Retrouver mon panier à ma prochaine visite

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite retrouver mon panier à ma prochaine visite\
Afin de ne pas tout recommencer.

**Description**

- Le panier est gardé 30 jours dans le navigateur, après la dernière modification.
- Seuls les produits et les quantités sont gardés. Les prix sont ceux du jour de la visite.
- Le panier n'est pas partagé entre deux navigateurs.

**Affichage**

- Le compteur du menu « Panier » est rétabli dès l'ouverture de la boutique.

**Critères d'acceptation**

**Scénario 1 – Retour sur la boutique** (`US-17-S1`)

ÉTANT DONNÉ un visiteur avec 2 articles dans le panier\
QUAND il recharge la page\
ALORS le compteur du panier indique toujours 2

**Scénario 2 – Panier de 30 jours** (`US-17-S2`)

ÉTANT DONNÉ un panier modifié pour la dernière fois le 12 septembre 2026\
QUAND le visiteur revient le 12 octobre 2026\
ALORS le panier est restauré

**Scénario 3 – Panier de 31 jours** (`US-17-S3`)

ÉTANT DONNÉ un panier modifié pour la dernière fois le 11 septembre 2026\
QUAND le visiteur revient le 12 octobre 2026\
ALORS le panier est vide

**Scénario 4 – Panier après une commande** (`US-17-S4`)

ÉTANT DONNÉ un client qui vient de commander\
QUAND il recharge la page\
ALORS le panier est vide

**Référence :** [EF-PANIER-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-01--gérer-son-panier), règles `WEB-CART-03`, `WEB-CART-04`

### US-18 : Annuler une commande qui n'est pas partie

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite annuler une commande qui n'est pas partie\
Afin de changer d'avis.

**Description**

- Seule une commande « En préparation » peut être annulée.
- L'annulation est immédiate, sans demande de confirmation.
- Le stock et les points de fidélité utilisés sont rendus. La facture reste consultable.

**Affichage**

- Le bouton « Annuler » apparaît seulement sur les commandes « En préparation ».

**Critères d'acceptation**

**Scénario 1 – Annuler une commande en préparation** (`US-18-S1`)

ÉTANT DONNÉ la commande « ORD-HIST-0006 » de 2 « Insulated Bottle », « En préparation » (scénario `order-history`)\
QUAND le client clique sur « Annuler »\
ALORS « Commande ORD-HIST-0006 annulée. » s'affiche\
ET le statut devient « Annulée »\
ET le stock du produit augmente de 2

**Scénario 2 – Commande déjà expédiée** (`US-18-S2`)

ÉTANT DONNÉ la commande « ORD-HIST-0005 », « Expédiée »\
QUAND le client ouvre « Mes commandes »\
ALORS aucun bouton « Annuler » n'est proposé pour cette commande

**Scénario 3 – Points rendus** (`US-18-S3`)

ÉTANT DONNÉ `premium_user`, avec 620 points, qui a utilisé 200 points pour une commande « En préparation »\
QUAND il annule la commande\
ALORS son solde revient à 620 points

**Référence :** [EF-SUIVI-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-02--annuler-une-commande), règles `ENG-ORD-01`, `API-CHK-02`, `API-MAIL-01`

### US-19 : Simuler le remboursement d'un retour

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite simuler le remboursement d'un retour\
Afin de décider si je renvoie l'article.

**Description**

- La simulation est proposée pour une commande « Livrée ». Elle ne crée aucune demande.
- Le client choisit les quantités à renvoyer. Un retour partiel est possible.
- Le remboursement correspond au montant réellement payé, remise déduite.
- La livraison est remboursée seulement si tous les articles sont renvoyés, dans la limite du tarif standard.
- Le délai est de 14 jours après la livraison, dernier jour inclus.

**Détail des champs**

- **Quantité à renvoyer :** nombre entier pour chaque article, de 0 à la quantité achetée, 0 par défaut.

**Affichage**

- Le résultat montre le montant, la part de livraison, les points retirés et la date limite.

**Critères d'acceptation**

**Scénario 1 – Retour partiel** (`US-19-S1`)

ÉTANT DONNÉ la commande « ORD-HIST-0003 », livrée le 29 septembre 2026, et la date du 12 octobre 2026\
QUAND le client choisit 1 des 2 « Practical QA Handbook » et clique sur « Calculer le remboursement »\
ALORS « Remboursement estimé : 24,90 € (dont livraison 0,00 €). 25 points seront retirés. Date limite : 13 octobre 2026. » s'affiche

**Scénario 2 – Délai dépassé** (`US-19-S2`)

ÉTANT DONNÉ la commande « ORD-HIST-0002 », livrée le 27 septembre 2026, et la date du 12 octobre 2026\
QUAND le client calcule le remboursement d'un article\
ALORS « Le délai de rétractation de 14 jours est dépassé (date limite : 11 octobre 2026). » s'affiche

**Scénario 3 – Aucun article choisi** (`US-19-S3`)

ÉTANT DONNÉ la commande « ORD-HIST-0003 », avec toutes les quantités à 0\
QUAND le client clique sur « Calculer le remboursement »\
ALORS « Sélectionnez au moins un article et une quantité valide. » s'affiche

**Scénario 4 – Commande non livrée** (`US-19-S4`)

ÉTANT DONNÉ la commande « ORD-HIST-0005 », « Expédiée »\
QUAND le client ouvre son détail\
ALORS aucun formulaire de retour n'est proposé

**Référence :** [EF-SUIVI-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-03--retourner-des-articles), règles `ENG-RET-01` à `ENG-RET-04`

### US-20 : Demander un retour

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite demander un retour\
Afin d'être remboursé.

**Description**

- La demande suit les mêmes règles que la simulation (US-19).
- Une commande accepte une seule demande de retour, même partielle.
- Le remboursement est fait ensuite par l'administrateur (US-34).

**Détail des champs**

- **Quantité à renvoyer :** nombre entier pour chaque article, de 0 à la quantité achetée, 0 par défaut.
- **Motif :** texte, facultatif, 500 caractères au maximum.

**Affichage**

- Après la demande, le détail affiche « Retour demandé » et le montant à rembourser.

**Critères d'acceptation**

**Scénario 1 – Demande acceptée** (`US-20-S1`)

ÉTANT DONNÉ la commande « ORD-HIST-0003 », livrée le 29 septembre 2026, et la date du 12 octobre 2026\
QUAND le client choisit 1 « Practical QA Handbook » et clique sur « Demander le retour »\
ALORS « Demande de retour enregistrée. » s'affiche\
ET le statut devient « Retour demandé »\
ET « Montant à rembourser : 24,90 € » s'affiche

**Scénario 2 – Dernier jour du délai** (`US-20-S2`)

ÉTANT DONNÉ la même commande, à la date du 13 octobre 2026\
QUAND le client demande un retour\
ALORS la demande est acceptée

**Scénario 3 – Lendemain du délai** (`US-20-S3`)

ÉTANT DONNÉ la même commande, à la date du 14 octobre 2026\
QUAND le client demande un retour\
ALORS « Cette commande ne peut plus être retournée. » s'affiche\
ET le statut reste « Livrée »

**Scénario 4 – Seconde demande** (`US-20-S4`)

ÉTANT DONNÉ une commande au statut « Retour demandé »\
QUAND le client ouvre son détail\
ALORS le formulaire de retour n'est plus proposé

**Référence :** [EF-SUIVI-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-03--retourner-des-articles), règles `ENG-RET-01`, `API-ORD-02`, `RG-SUIVI-01`, `API-MAIL-01`

### US-21 : Consulter et imprimer une facture

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite consulter et imprimer une facture\
Afin de garder une preuve d'achat.

**Description**

- Chaque commande a une facture, même annulée.
- Les factures sont numérotées par année, sans trou, par exemple « FA-2026-000001 ».
- La date de la facture est celle de la commande, en heure de Paris.

**Affichage**

- La facture montre le vendeur, le client, l'adresse, les articles, les prix unitaires, les taux de TVA et les totaux.
- « Imprimer » ouvre l'impression du navigateur. Le menu, le pied de page et les messages ne sont pas imprimés.

**Critères d'acceptation**

**Scénario 1 – Consulter une facture** (`US-21-S1`)

ÉTANT DONNÉ la commande « ORD-HIST-0003 » de `standard_user`\
QUAND il ouvre sa facture\
ALORS le numéro « FA-2026-000003 », la date du 25 septembre 2026 et le total TTC de 129,79 € s'affichent\
ET la TVA est détaillée à 20 % et à 5,5 %

**Scénario 2 – Numéros qui se suivent** (`US-21-S2`)

ÉTANT DONNÉ un jeu de données sans commande\
QUAND le client passe 2 commandes en 2026\
ALORS les factures portent les numéros « FA-2026-000001 » et « FA-2026-000002 »

**Scénario 3 – Imprimer** (`US-21-S3`)

ÉTANT DONNÉ une facture affichée\
QUAND le client clique sur « Imprimer »\
ALORS la fenêtre d'impression du navigateur s'ouvre

**Scénario 4 – Commande passée après minuit** (`US-21-S4`)

ÉTANT DONNÉ une commande passée le 1er juillet 2026 à 00:30, heure de Paris\
QUAND le client ouvre la facture\
ALORS la date affichée est le 01 juillet 2026

**Scénario 5 – Facture d'un autre client** (`US-21-S5`)

ÉTANT DONNÉ une commande de `standard_user`\
QUAND `premium_user` ouvre l'adresse de la facture\
ALORS « Commande introuvable. » s'affiche

**Référence :** [EF-SUIVI-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-01--consulter-ses-commandes-et-ses-factures), règles `ENG-ORD-02`, `API-ORD-01`, `ENG-TIME-01`, `ENG-VAT-02`

### US-22 : Payer en 3 ou 4 fois sans frais

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite payer en 3 ou 4 fois sans frais\
Afin d'étaler la dépense.

**Description**

- Le paiement en 3 ou 4 fois est possible de 100 € à 2 000 € inclus, par carte.
- Il est sans frais. Les centimes restants vont sur la première échéance.
- Les échéances tombent le même jour chaque mois, ou le dernier jour d'un mois plus court.

**Détail des champs**

- **Échéancier :** liste, « En une fois » par défaut, « 3 fois sans frais » ou « 4 fois sans frais ».

**Affichage**

- Le choix apparaît à l'étape Paiement.
- Le détail de la commande montre chaque échéance avec sa date.

**Critères d'acceptation**

**Scénario 1 – Commande payée en 3 fois** (`US-22-S1`)

ÉTANT DONNÉ un client avec 1 « Ergonomic Chair » à 199,99 €, livraison offerte\
QUAND il choisit « 3 fois sans frais » et valide la commande\
ALORS « Paiement en 3 fois, première échéance de 66,67 € aujourd'hui. » s'affiche\
ET les deux échéances suivantes sont de 66,66 €

**Scénario 2 – Total sous le minimum** (`US-22-S2`)

ÉTANT DONNÉ un client dont le total est de 99,99 €\
QUAND il arrive à l'étape Paiement\
ALORS « Paiement en 3 ou 4 fois disponible de 100 € à 2 000 €. » s'affiche\
ET la liste « Échéancier » est absente

**Scénario 3 – Échéance un 31 janvier** (`US-22-S3`)

ÉTANT DONNÉ une commande de 100,01 € payée en 3 fois le 31 janvier 2026\
QUAND les échéances sont calculées\
ALORS elles sont de 33,35 € le 31 janvier, 33,33 € le 28 février et 33,33 € le 31 mars 2026

**Scénario 4 – Paiement à la livraison** (`US-22-S4`)

ÉTANT DONNÉ un client qui a choisi « Paiement à la livraison » et « 3 fois sans frais »\
QUAND il valide la commande\
ALORS « Paiement en plusieurs fois indisponible : carte requise, total entre 100 € et 2 000 €. » s'affiche\
ET aucune commande n'est créée

**Référence :** [EF-PAIE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-paie-02--payer-en-3-ou-4-fois), règles `ENG-INST-01`, `ENG-INST-02`, `ENG-INST-03`, `ENG-TIME-02`

### US-23 : Modifier mon profil et mon adresse

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite modifier mon profil et mon adresse\
Afin de garder des informations justes.

**Description**

- Le client peut corriger ses informations à tout moment.
- L'adresse est complète ou absente : adresse, ville, code postal et pays vont ensemble.
- L'adresse enregistrée préremplit les prochaines commandes. Les anciennes commandes ne changent pas.

**Détail des champs**

- **Prénom, Nom :** texte, obligatoires, de 1 à 60 caractères.
- **E-mail :** obligatoire, format `nom@exemple.fr`, unique.
- **Téléphone :** facultatif, de 6 à 20 chiffres, espaces, points ou tirets, avec « + » possible au début.
- **Adresse, Ville, Code postal, Pays :** facultatifs, mais tous remplis ou tous vides.

**Affichage**

- Les champs sont préremplis avec les valeurs enregistrées.

**Critères d'acceptation**

**Scénario 1 – Modifier la ville** (`US-23-S1`)

ÉTANT DONNÉ `standard_user` sur son profil\
QUAND il remplace sa ville par « Paris » et enregistre\
ALORS « Profil enregistré. » s'affiche\
ET l'étape Adresse de sa prochaine commande propose « Paris »

**Scénario 2 – Adresse incomplète** (`US-23-S2`)

ÉTANT DONNÉ `standard_user` sur son profil\
QUAND il efface seulement le code postal et enregistre\
ALORS « Certains champs sont invalides. Adresse : remplissez l'adresse, la ville, le code postal et le pays, ou aucun des quatre. » s'affiche

**Scénario 3 – E-mail d'un autre compte** (`US-23-S3`)

ÉTANT DONNÉ `standard_user` sur son profil\
QUAND il saisit l'adresse `premium.user@example.test` et enregistre\
ALORS « Cet e-mail est déjà utilisé. Connectez-vous ou utilisez-en un autre. » s'affiche

**Scénario 4 – Téléphone invalide** (`US-23-S4`)

ÉTANT DONNÉ `standard_user` sur son profil\
QUAND il saisit le téléphone « 123 » et enregistre\
ALORS « Certains champs sont invalides. Téléphone : 6 à 20 chiffres, espaces, points ou tirets. » s'affiche

**Référence :** [EF-COMPTE-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-03--modifier-son-profil), règles `API-ACC-01`, `RG-COMPTE-01`, `WEB-ACC-03`, `WEB-FORM-01`

### US-24 : Lire les avis des clients

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite lire les avis des clients\
Afin de juger un produit.

**Description**

- Les avis sont publics : aucun compte n'est nécessaire.
- Ils vont du plus récent au plus ancien.
- Avant le premier avis, la note du produit est sa note de départ. Dès le premier avis, c'est la moyenne des avis.

**Affichage**

- Chaque avis montre l'auteur, la note, la date et le commentaire.
- Sans avis, « Pas encore d'avis. » s'affiche.

**Critères d'acceptation**

**Scénario 1 – Produit sans avis** (`US-24-S1`)

ÉTANT DONNÉ un produit sans avis client, « Automation Patterns »\
QUAND un visiteur ouvre sa fiche\
ALORS « Pas encore d'avis. » s'affiche

**Scénario 2 – Moyenne des avis** (`US-24-S2`)

ÉTANT DONNÉ 2 avis sur « Automation Patterns », de 5 et 3 étoiles\
QUAND un visiteur cherche ce produit dans la boutique\
ALORS sa carte affiche la note 4 et 2 avis

**Scénario 3 – Ordre des avis** (`US-24-S3`)

ÉTANT DONNÉ un avis publié le 12 octobre 2026 et un autre le 13 octobre 2026\
QUAND un visiteur ouvre la fiche\
ALORS l'avis du 13 octobre est affiché en premier

**Scénario 4 – Commentaire avec du code HTML** (`US-24-S4`)

ÉTANT DONNÉ un avis dont le commentaire est `<b>Super</b>`\
QUAND un visiteur ouvre la fiche\
ALORS le commentaire s'affiche tel quel, sans mise en gras

**Référence :** [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit), règles `ENG-CAT-04`, `WEB-SEC-01`

### US-25 : Noter et commenter un produit

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite noter et commenter un produit\
Afin de partager mon expérience.

**Description**

- Il faut être connecté. Il n'est pas nécessaire d'avoir acheté le produit.
- Un client publie un seul avis par produit.
- L'avis est visible aussitôt et change la note du produit.

**Détail des champs**

- **Note :** liste, obligatoire, de 1 à 5 étoiles, 5 par défaut.
- **Commentaire :** texte, obligatoire, de 3 à 500 caractères.

**Affichage**

- Le formulaire est sous les avis. Il est absent pour un visiteur non connecté.

**Critères d'acceptation**

**Scénario 1 – Publier un avis** (`US-25-S1`)

ÉTANT DONNÉ `standard_user` sur la fiche « Wireless Headphones »\
QUAND il publie un avis de 1 étoile avec le commentaire « Décevant »\
ALORS « Merci pour votre avis. » s'affiche\
ET l'avis apparaît avec sa note

**Scénario 2 – Second avis sur le même produit** (`US-25-S2`)

ÉTANT DONNÉ un client qui a déjà noté le produit\
QUAND il publie un second avis\
ALORS « Vous avez déjà donné votre avis sur ce produit. » s'affiche

**Scénario 3 – Commentaire trop court** (`US-25-S3`)

ÉTANT DONNÉ un client sur une fiche produit\
QUAND il envoie un commentaire de 2 caractères\
ALORS l'avis est refusé\
ET aucun avis n'est ajouté

**Scénario 4 – Commentaire à la limite** (`US-25-S4`)

ÉTANT DONNÉ un client sur une fiche produit\
QUAND il envoie un commentaire de 3 caractères\
ALORS « Merci pour votre avis. » s'affiche

**Scénario 5 – Visiteur non connecté** (`US-25-S5`)

ÉTANT DONNÉ un visiteur sans compte\
QUAND il ouvre une fiche produit\
ALORS aucun formulaire d'avis n'est proposé

**Référence :** [EF-PROD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-02--donner-un-avis), règle `API-CAT-03`

### US-26 : Accepter, refuser ou choisir mes cookies

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite accepter, refuser ou choisir mes cookies\
Afin de contrôler mes données.

**Description**

- Refuser est aussi simple qu'accepter : les deux boutons ont la même apparence.
- Aucune case facultative n'est cochée d'avance.
- Le choix vaut 182 jours. Il est ensuite redemandé, comme en cas de nouvelle version de la politique.
- Le visiteur peut changer d'avis à tout moment avec « Gérer mes cookies ».

**Détail des champs**

- **Mesure d'audience, Personnalisation :** cases facultatives, non cochées par défaut.

**Affichage**

- Le bandeau s'affiche à la première visite. Il propose « Tout refuser », « Tout accepter » et « Personnaliser ».

**Critères d'acceptation**

**Scénario 1 – Première visite** (`US-26-S1`)

ÉTANT DONNÉ un navigateur sans choix enregistré\
QUAND le visiteur ouvre la boutique\
ALORS le bandeau s'affiche

**Scénario 2 – Tout refuser** (`US-26-S2`)

ÉTANT DONNÉ le bandeau affiché\
QUAND le visiteur clique sur « Tout refuser »\
ALORS « Vos choix ont été enregistrés. » s'affiche\
ET le bandeau disparaît

**Scénario 3 – Cases non cochées** (`US-26-S3`)

ÉTANT DONNÉ le bandeau affiché\
QUAND le visiteur clique sur « Personnaliser »\
ALORS les cases « Mesure d'audience » et « Personnalisation » sont proposées, non cochées

**Scénario 4 – Choix encore valable** (`US-26-S4`)

ÉTANT DONNÉ un choix enregistré le 1er janvier 2026\
QUAND le visiteur revient le 1er juillet 2026\
ALORS le bandeau ne s'affiche pas

**Scénario 5 – Choix expiré** (`US-26-S5`)

ÉTANT DONNÉ un choix enregistré le 1er janvier 2026\
QUAND le visiteur revient le 2 juillet 2026, 182 jours après\
ALORS le bandeau s'affiche à nouveau

**Scénario 6 – Changer d'avis** (`US-26-S6`)

ÉTANT DONNÉ un visiteur qui a tout refusé\
QUAND il clique sur « Gérer mes cookies »\
ALORS le bandeau s'affiche avec ses choix actuels

**Référence :** [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--choisir-ses-cookies), règles `WEB-RGPD-01`, `WEB-RGPD-03`, `ENG-PRIV-03`, `API-ACC-02`

### US-27 : Exporter mes données

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite exporter mes données\
Afin de savoir ce qui est enregistré.

**Description**

- L'export contient le compte, les commandes, les avis, les favoris, les points, les alertes, les consentements et les e-mails simulés du client.
- Il ne contient ni mot de passe, ni donnée d'un autre client.

**Affichage**

- Un clic télécharge un fichier JSON dont le nom contient la date du jour.

**Critères d'acceptation**

**Scénario 1 – Télécharger ses données** (`US-27-S1`)

ÉTANT DONNÉ `standard_user` sur « Mes données », le 12 octobre 2026\
QUAND il clique sur « Exporter mes données »\
ALORS le fichier `qa-demo-store-export-2026-10-12.json` est téléchargé\
ET « Export téléchargé. » s'affiche

**Scénario 2 – Contenu complet** (`US-27-S2`)

ÉTANT DONNÉ un client avec 6 commandes (scénario `order-history`)\
QUAND il exporte ses données\
ALORS le fichier contient les 6 commandes et ses informations de compte

**Scénario 3 – Aucun mot de passe** (`US-27-S3`)

ÉTANT DONNÉ un client connecté\
QUAND il exporte ses données\
ALORS le fichier ne contient ni mot de passe, ni empreinte de mot de passe

**Scénario 4 – Visiteur non connecté** (`US-27-S4`)

ÉTANT DONNÉ un visiteur sans compte\
QUAND il ouvre `#/my-data`\
ALORS la page « Connexion » s'affiche

**Référence :** [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données), règles `API-ACC-03`, `API-MAIL-03`

### US-28 : Donner ou retirer mon accord pour la newsletter

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite donner ou retirer mon accord pour la newsletter\
Afin de choisir ce que je reçois.

**Description**

- L'accord se donne à l'inscription ou dans « Mes données ». Il se retire au même endroit.
- Chaque changement est daté et enregistré comme preuve.
- Donner son accord crée un e-mail simulé. Aucun e-mail réel ne part.

**Détail des champs**

- **Recevoir la newsletter :** case, non cochée par défaut.

**Affichage**

- La case montre le choix enregistré.

**Critères d'acceptation**

**Scénario 1 – Donner son accord** (`US-28-S1`)

ÉTANT DONNÉ un client qui n'a pas donné son accord, sur « Mes données »\
QUAND il coche « Recevoir la newsletter » et enregistre\
ALORS « Consentement mis à jour. » s'affiche\
ET la case est cochée à la visite suivante

**Scénario 2 – Retirer son accord** (`US-28-S2`)

ÉTANT DONNÉ un client qui a donné son accord\
QUAND il décoche la case et enregistre\
ALORS « Consentement mis à jour. » s'affiche\
ET la case n'est plus cochée à la visite suivante

**Scénario 3 – Accord à l'inscription** (`US-28-S3`)

ÉTANT DONNÉ un visiteur qui coche la newsletter dans le formulaire d'inscription\
QUAND il crée son compte, puis ouvre « Mes données »\
ALORS la case « Recevoir la newsletter » est cochée

**Référence :** [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données), règles `API-ACC-02`, `WEB-ACC-04`, `API-MAIL-03`

### US-29 : Supprimer mon compte

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite supprimer mon compte\
Afin d'effacer mes données.

**Description**

- La suppression demande le mot de passe et ne peut pas être annulée.
- Le compte, les favoris, les points, les alertes, les devis, les e-mails simulés et les sessions sont supprimés.
- Les commandes sont gardées 10 ans, détachées du client. L'adresse de livraison reste sur la facture.
- Les avis restent, avec l'auteur « Former customer ».

**Détail des champs**

- **Confirmez avec votre mot de passe :** obligatoire.

**Affichage**

- Après la suppression, la boutique s'ouvre et le visiteur est déconnecté.

**Critères d'acceptation**

**Scénario 1 – Suppression confirmée** (`US-29-S1`)

ÉTANT DONNÉ `standard_user` sur « Mes données »\
QUAND il saisit son mot de passe et clique sur « Supprimer définitivement mon compte »\
ALORS « Votre compte a été supprimé. » s'affiche\
ET il ne peut plus se connecter

**Scénario 2 – Mauvais mot de passe** (`US-29-S2`)

ÉTANT DONNÉ `standard_user` sur « Mes données »\
QUAND il saisit un mot de passe faux et confirme\
ALORS « Identifiant ou mot de passe incorrect. Vérifiez votre saisie. » s'affiche\
ET le compte existe toujours

**Scénario 3 – Commandes gardées sans le nom du compte** (`US-29-S3`)

ÉTANT DONNÉ un client avec une commande, qui supprime son compte\
QUAND l'administrateur ouvre la liste des commandes\
ALORS la commande est présente, avec un pseudonyme qui commence par « deleted- »

**Scénario 4 – Essais de mot de passe limités** (`US-29-S4`)

ÉTANT DONNÉ 5 mots de passe faux saisis pour supprimer un compte\
QUAND le client essaie une sixième fois\
ALORS « Trop de tentatives. Réessayez dans 15 minutes. » s'affiche\
_Écart connu : EC-24_

**Référence :** [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données), règles `API-ACC-04`, `RG-CMD-04`

### US-30 : Lire la politique de confidentialité

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite lire la politique de confidentialité\
Afin de connaître mes droits.

**Description**

- La politique est publique et accessible depuis toutes les pages, par le pied de page et le bandeau de cookies.
- Elle porte un numéro de version. Une nouvelle version redemande le choix des cookies.

**Affichage**

- La page a 8 parties : responsable, finalités, durées, destinataires, droits, cookies, sécurité et contact.

**Critères d'acceptation**

**Scénario 1 – Ouvrir la politique** (`US-30-S1`)

ÉTANT DONNÉ un visiteur sur n'importe quelle page\
QUAND il clique sur « Politique de confidentialité » dans le pied de page\
ALORS la page s'ouvre avec ses 8 parties

**Scénario 2 – Accès sans compte ni choix de cookies** (`US-30-S2`)

ÉTANT DONNÉ un visiteur à sa première visite, bandeau affiché\
QUAND il clique sur « En savoir plus » dans le bandeau\
ALORS la politique de confidentialité s'affiche

**Scénario 3 – Durées de conservation** (`US-30-S3`)

ÉTANT DONNÉ la politique affichée\
QUAND le visiteur lit la partie « Durées de conservation »\
ALORS les durées du compte (3 ans), des factures (10 ans) et du choix de cookies (6 mois) sont indiquées

**Référence :** [EF-RGPD-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-03--lire-la-politique-de-confidentialité), règle `RG-RGPD-01`

### US-31 : Utiliser la boutique au clavier

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite utiliser la boutique au clavier\
Afin de m'en servir sans souris.

**Description**

- Toutes les actions sont possibles avec Tab, Entrée, Espace et les flèches.
- L'élément actif a toujours un contour visible.
- Le premier élément de la page est le lien « Aller au contenu ».
- Après un changement de page, le lecteur est placé sur le titre.

**Affichage**

- Après un formulaire refusé, le premier champ à corriger devient l'élément actif.

**Critères d'acceptation**

**Scénario 1 – Aller au contenu** (`US-31-S1`)

ÉTANT DONNÉ un visiteur sur le panier, qui a atteint le lien « Aller au contenu » avec Tab\
QUAND il appuie sur Entrée\
ALORS le contenu principal devient l'élément actif\
ET la page Panier reste affichée

**Scénario 2 – Contour visible** (`US-31-S2`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il parcourt les liens et les boutons avec Tab\
ALORS chaque élément atteint a un contour visible

**Scénario 3 – Changement de page** (`US-31-S3`)

ÉTANT DONNÉ un visiteur sur la boutique\
QUAND il ouvre une autre page au clavier\
ALORS le titre de la nouvelle page devient l'élément actif

**Scénario 4 – Formulaire refusé** (`US-31-S4`)

ÉTANT DONNÉ un client à l'étape Adresse, avec une adresse de 2 caractères\
QUAND il valide l'étape avec Entrée\
ALORS le champ « Adresse » devient l'élément actif et son erreur est indiquée

**Scénario 5 – Titre propre à chaque page** (`US-31-S5`)

ÉTANT DONNÉ un visiteur qui utilise un lecteur d'écran\
QUAND il ouvre successivement deux pages\
ALORS l'onglet du navigateur a un titre différent pour chacune\
_Écart connu : EC-14_

**Référence :** [Section 11](specs/SPECIFICATIONS_FONCTIONNELLES.md#11-exigences-non-fonctionnelles-visibles), règles `RG-PREF-02`, `WEB-NAV-02`, `WEB-FORM-01`, `RG-CMD-06`

### US-32 : Modifier le prix, le stock et la visibilité d'un produit

**Priorité :** P2

**Résumé**

En tant qu'administrateur,\
Je souhaite modifier le prix, le stock et la visibilité d'un produit\
Afin de tenir le catalogue à jour.

**Description**

- Seul un administrateur ouvre la page Administration.
- Les changements sont visibles aussitôt dans la boutique.
- Un produit désactivé n'est plus visible par les clients. L'administrateur le voit toujours.
- Remettre en stock un produit épuisé prévient les clients qui ont demandé une alerte.

**Détail des champs**

- **Stock :** nombre entier, de 0 à 100 000.
- **Prix TTC (€) :** nombre, de 0,01 à 100 000.
- **Actif :** case.

**Affichage**

- Le tableau montre une ligne par produit, avec un bouton « Enregistrer » sur chacune.

**Critères d'acceptation**

**Scénario 1 – Remettre un produit en stock** (`US-32-S1`)

ÉTANT DONNÉ `admin_user` sur l'administration, et « Aroma Diffuser » épuisé\
QUAND il passe son stock à 30 et enregistre\
ALORS « Produit enregistré. » s'affiche\
ET le produit est « En stock » dans la boutique

**Scénario 2 – Changer un prix** (`US-32-S2`)

ÉTANT DONNÉ `admin_user` sur l'administration\
QUAND il passe le prix d'« Automation Patterns » à 40,00 € et enregistre\
ALORS la boutique affiche 40,00 €

**Scénario 3 – Désactiver un produit** (`US-32-S3`)

ÉTANT DONNÉ `admin_user` sur l'administration\
QUAND il décoche « Actif » pour « Automation Patterns » et enregistre\
ALORS le produit n'apparaît plus dans la boutique des clients

**Scénario 4 – Accès refusé à un client** (`US-32-S4`)

ÉTANT DONNÉ `standard_user` connecté\
QUAND il ouvre l'adresse `#/admin`\
ALORS « Accès refusé » s'affiche

**Scénario 5 – Badge mis à jour** (`US-32-S5`)

ÉTANT DONNÉ « Aroma Diffuser » remis en stock par l'administrateur\
QUAND un visiteur voit sa carte\
ALORS le badge « Épuisé » n'est plus affiché\
_Écart connu : EC-16_

**Scénario 6 – Stock vidé** (`US-32-S6`)

ÉTANT DONNÉ `admin_user` sur l'administration\
QUAND il vide le champ « Stock » d'un produit et enregistre\
ALORS le changement est refusé ou ignoré, et le stock ne change pas\
_Écart connu : EC-18_

**Référence :** [EF-ADMIN-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-01--gérer-les-produits), règles `API-ADM-01`, `API-CAT-02`, `WEB-ADM-01`, `API-MAIL-02`

### US-33 : Faire avancer une commande jusqu'à la livraison

**Priorité :** P2

**Résumé**

En tant qu'administrateur,\
Je souhaite faire avancer une commande jusqu'à la livraison\
Afin d'informer le client.

**Description**

- Une commande suit un ordre fixe : « En préparation », « Expédiée », « Livrée ». Seule une commande « En préparation » peut être annulée.
- Seuls les statuts suivants permis sont proposés.
- Le passage à « Livrée » enregistre la date de livraison et crédite les points de fidélité.
- Chaque changement crée un e-mail simulé pour le client.

**Affichage**

- La liste montre toutes les commandes, de la plus récente à la plus ancienne, avec le client, le total et le statut.

**Critères d'acceptation**

**Scénario 1 – Expédier une commande** (`US-33-S1`)

ÉTANT DONNÉ la commande « ORD-HIST-0006 », « En préparation » (scénario `order-history`)\
QUAND `admin_user` clique sur « Expédiée »\
ALORS « Statut de la commande ORD-HIST-0006 modifié. » s'affiche\
ET le statut devient « Expédiée »

**Scénario 2 – Livrer une commande** (`US-33-S2`)

ÉTANT DONNÉ la commande « ORD-HIST-0005 » de `standard_user`, « Expédiée », d'un montant de 89,99 € d'articles\
QUAND `admin_user` clique sur « Livrée »\
ALORS le statut devient « Livrée »\
ET 89 points sont crédités au client

**Scénario 3 – Statuts proposés** (`US-33-S3`)

ÉTANT DONNÉ une commande « Expédiée » et une commande « Annulée »\
QUAND `admin_user` consulte la liste\
ALORS seul « Livrée » est proposé pour la première\
ET aucun statut n'est proposé pour la seconde

**Scénario 4 – Client informé** (`US-33-S4`)

ÉTANT DONNÉ une commande de `standard_user` que l'administrateur vient d'expédier\
QUAND `standard_user` ouvre « E-mails simulés »\
ALORS un e-mail annonce que la commande est expédiée

**Référence :** [EF-ADMIN-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-02--suivre-les-commandes), règles `API-ADM-02`, `ENG-ORD-01`, `RG-ADMIN-01`, `API-MAIL-01`

### US-34 : Rembourser un retour

**Priorité :** P2

**Résumé**

En tant qu'administrateur,\
Je souhaite rembourser un retour\
Afin de terminer une demande client.

**Description**

- Le remboursement est possible seulement après une demande de retour du client (US-20).
- Le montant est celui calculé au moment de la demande.
- Le remboursement remet les articles renvoyés en stock et retire les points gagnés, en proportion.

**Affichage**

- Le bouton « Remboursée » apparaît seulement pour une commande au statut « Retour demandé ».

**Critères d'acceptation**

**Scénario 1 – Rembourser un retour** (`US-34-S1`)

ÉTANT DONNÉ une demande de retour de 1 « Practical QA Handbook » sur la commande « ORD-HIST-0003 »\
QUAND `admin_user` clique sur « Remboursée »\
ALORS le statut devient « Remboursée »\
ET le stock du produit augmente de 1\
ET 25 points sont retirés au client

**Scénario 2 – Commande livrée sans demande** (`US-34-S2`)

ÉTANT DONNÉ une commande « Livrée » sans demande de retour\
QUAND `admin_user` consulte la liste\
ALORS aucun remboursement n'est proposé

**Scénario 3 – Client informé du montant** (`US-34-S3`)

ÉTANT DONNÉ un retour de 24,90 € que l'administrateur vient de rembourser\
QUAND le client ouvre « E-mails simulés »\
ALORS un e-mail indique « Nous vous avons remboursé 24,90 €. »

**Référence :** [EF-ADMIN-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-02--suivre-les-commandes), règles `API-ORD-02`, `RG-ADMIN-01`, `ENG-RET-04`

### US-35 : Purger les données arrivées à échéance

**Priorité :** P2

**Résumé**

En tant qu'administrateur,\
Je souhaite purger les données arrivées à échéance\
Afin de respecter les durées de conservation.

**Description**

- La purge applique les durées de conservation : 3 ans d'inactivité pour un compte, 10 ans pour une commande, 1 an pour les journaux, les alertes et les e-mails simulés.
- Une donnée est purgée à partir de son jour d'échéance.
- Les devis et les sessions expirés sont aussi supprimés.
- Les comptes administrateurs ne sont jamais purgés.

**Affichage**

- Le résultat montre le nombre d'éléments purgés par type.

**Critères d'acceptation**

**Scénario 1 – Purger des données échues** (`US-35-S1`)

ÉTANT DONNÉ un jeu de données avec des éléments échus (scénario `rgpd-expired`)\
QUAND `admin_user` clique sur « Lancer la purge »\
ALORS « Purge effectuée. » s'affiche\
ET 1 compte, 1 commande, 1 preuve de consentement, 1 journal et 1 alerte sont comptés

**Scénario 2 – Seconde purge** (`US-35-S2`)

ÉTANT DONNÉ une purge qui vient d'être faite\
QUAND `admin_user` relance la purge\
ALORS tous les compteurs sont à 0

**Scénario 3 – Aucune donnée échue** (`US-35-S3`)

ÉTANT DONNÉ le jeu de données de départ\
QUAND `admin_user` lance la purge\
ALORS aucun compte ni aucune commande n'est purgé

**Scénario 4 – Compte inactif anonymisé** (`US-35-S4`)

ÉTANT DONNÉ un compte inactif depuis plus de 3 ans\
QUAND `admin_user` lance la purge\
ALORS le compte est anonymisé\
_Écart connu : EC-34_

**Référence :** [EF-ADMIN-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-04--purger-les-données-anciennes), règles `ENG-PRIV-01`, `ENG-PRIV-02`, `API-ADM-04`, `API-ADM-05`

### US-36 : Charger un scénario et réinitialiser les données

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite charger un scénario et réinitialiser les données\
Afin de partir d'un état connu.

**Description**

- 6 scénarios existent : `default`, `empty-catalog`, `low-stock`, `order-history`, `loyalty-gold` et `rgpd-expired`.
- Charger un scénario remplace toutes les données, vide le panier et ferme les sessions.
- L'horloge et la graine choisies sont gardées.
- Aucune confirmation n'est demandée.

**Détail des champs**

- **Scénario :** liste de 6 valeurs, `default` au départ.

**Affichage**

- La liste est dans la barre QA (`?qa=1`). Le bouton « Réinitialiser les données de démo » du pied de page recharge le scénario actuel.

**Critères d'acceptation**

**Scénario 1 – Charger un scénario** (`US-36-S1`)

ÉTANT DONNÉ la barre QA affichée\
QUAND le testeur choisit « order-history » et clique sur « Recharger »\
ALORS « Données de démo réinitialisées (scénario order-history). » s'affiche

**Scénario 2 – Session et panier vidés** (`US-36-S2`)

ÉTANT DONNÉ un client connecté avec un article dans le panier\
QUAND il clique sur « Réinitialiser les données de démo »\
ALORS il est déconnecté\
ET le panier est vide

**Scénario 3 – Stocks faibles** (`US-36-S3`)

ÉTANT DONNÉ la barre QA affichée\
QUAND le testeur charge « low-stock »\
ALORS aucun produit n'a un stock supérieur à 3

**Scénario 4 – Client au niveau Or** (`US-36-S4`)

ÉTANT DONNÉ le scénario `loyalty-gold` chargé\
QUAND `standard_user` ouvre « Fidélité »\
ALORS son niveau est « Or », avec 1600 points

**Référence :** [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--préparer-un-état-de-test), règles `API-SYS-01`, `API-SYS-02`, `API-SYS-03`, `API-SYS-04`, `WEB-QA-02`

### US-37 : Figer l'horloge et les identifiants

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite figer l'horloge et les identifiants\
Afin d'obtenir des résultats prévisibles.

**Description**

- L'horloge figée pilote les promotions, les codes promo, la livraison, les retours, les points, la purge et la durée des devis et des sessions.
- Elle reste figée après un rechargement, jusqu'à un clic sur « Temps réel ».
- Une graine (`?seed=42`) rend les numéros de commande prévisibles. Un numéro déjà pris n'est jamais réutilisé.

**Détail des champs**

- **Figer à (ISO 8601) :** date et heure avec fuseau, par exemple `2026-12-31T23:59:30+01:00`.

**Affichage**

- La barre QA affiche l'heure de la boutique et la mention « figée ».

**Critères d'acceptation**

**Scénario 1 – Figer l'horloge** (`US-37-S1`)

ÉTANT DONNÉ la barre QA affichée\
QUAND le testeur saisit `2026-12-31T23:59:30+01:00` et clique sur « Figer »\
ALORS « Réglages QA appliqués. » s'affiche\
ET la barre QA indique « figée »

**Scénario 2 – Date sans fuseau** (`US-37-S2`)

ÉTANT DONNÉ la barre QA affichée\
QUAND le testeur saisit « demain » et clique sur « Figer »\
ALORS « Certains champs sont invalides. Date et heure : format 2026-12-31T23:59:30+01:00. » s'affiche

**Scénario 3 – Retour à l'heure réelle** (`US-37-S3`)

ÉTANT DONNÉ une horloge figée\
QUAND le testeur clique sur « Temps réel »\
ALORS la barre QA n'indique plus « figée »

**Scénario 4 – Numéros prévisibles** (`US-37-S4`)

ÉTANT DONNÉ deux navigateurs vierges, ouverts avec `?seed=42`\
QUAND le testeur suit le même parcours de commande dans chacun\
ALORS les deux commandes ont le même numéro

**Scénario 5 – Aucun numéro réutilisé** (`US-37-S5`)

ÉTANT DONNÉ une commande passée avec `?seed=42`\
QUAND le testeur recharge la page et passe une autre commande\
ALORS les deux commandes ont des numéros différents\
ET elles sont toutes les deux dans « Mes commandes »

**Référence :** [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--préparer-un-état-de-test), règles `WEB-QA-01`, `WEB-QA-02`, `API-SYS-02`, `API-MAIL-04`, `RG-QA-01`

### US-38 : Simuler des lenteurs et des pannes

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite simuler des lenteurs et des pannes\
Afin de tester les cas d'erreur.

**Description**

- La latence retarde chaque appel, jusqu'à 30 000 ms.
- Une panne s'écrit `route:code`, par exemple `quotes:503`. Plusieurs pannes sont séparées par des virgules.
- La route est le premier mot après `/api/v1/`. Une règle mal écrite est ignorée.
- Un appel en panne n'est pas envoyé au serveur.

**Détail des champs**

- **Latence (ms) :** nombre, facultatif, de 0 à 30 000, 0 par défaut.
- **Pannes (route:code) :** texte, facultatif, code à partir de 400.

**Affichage**

- Les réglages se font dans la barre QA, ou dans l'adresse avec `?latency=` et `?fail=`.

**Critères d'acceptation**

**Scénario 1 – Panne sur le catalogue** (`US-38-S1`)

ÉTANT DONNÉ un testeur\
QUAND il ouvre la boutique avec `?fail=products:500`\
ALORS « Panne simulée par la barre d'outils QA. » s'affiche\
ET aucun produit n'est affiché

**Scénario 2 – Panne retirée** (`US-38-S2`)

ÉTANT DONNÉ une panne active sur `products`\
QUAND le testeur vide le champ « Pannes », clique sur « Appliquer », puis ouvre à nouveau la boutique\
ALORS les produits s'affichent

**Scénario 3 – Panne sur le calcul du total** (`US-38-S3`)

ÉTANT DONNÉ un panier avec un article et une panne sur `quotes`\
QUAND le testeur ouvre le panier\
ALORS « Panne simulée par la barre d'outils QA. » s'affiche\
ET aucun total n'est affiché

**Scénario 4 – Latence au-dessus du maximum** (`US-38-S4`)

ÉTANT DONNÉ un testeur\
QUAND il ouvre la boutique avec `?latency=99999`\
ALORS chaque appel est retardé de 30 secondes, et non de 99 secondes

**Scénario 5 – Règle mal écrite** (`US-38-S5`)

ÉTANT DONNÉ un testeur\
QUAND il ouvre la boutique avec `?fail=products`\
ALORS la règle est ignorée et les produits s'affichent

**Référence :** [EF-QA-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-02--simuler-lenteur-et-pannes), règles `WEB-QA-03`, `RG-QA-02`

### US-39 : Me connecter avec un compte à problème

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite me connecter avec un compte à problème\
Afin de m'entraîner à trouver des défauts.

**Description**

- 6 comptes contiennent des défauts volontaires : `problem_user`, `glitch_user`, `error_user`, `rounding_user`, `a11y_user` et `i18n_user`.
- Un défaut touche seulement le compte concerné. Il disparaît à la déconnexion.
- Les zones à explorer sont dans le guide des comptes à problème. La nature des défauts n'est pas décrite ici.

**Affichage**

- La barre QA affiche le compte connecté et son profil de défaut.

**Critères d'acceptation**

**Scénario 1 – Se connecter avec un compte à problème** (`US-39-S1`)

ÉTANT DONNÉ un testeur sur « Connexion », avec la barre QA affichée\
QUAND il se connecte avec `problem_user` et `demo123`\
ALORS la connexion réussit\
ET la barre QA indique le profil de défaut du compte

**Scénario 2 – Compte normal non touché** (`US-39-S2`)

ÉTANT DONNÉ un testeur qui vient d'utiliser un compte à problème\
QUAND il se connecte avec `standard_user`\
ALORS la barre QA n'indique aucun profil de défaut

**Scénario 3 – Défauts désactivés sur l'API Node** (`US-39-S3`)

ÉTANT DONNÉ l'API Node lancée avec `QADS_FAULTS=0`\
QUAND le testeur se connecte avec un compte à problème\
ALORS le compte se comporte comme un compte normal

**Référence :** [EF-QA-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-03--sentraîner-avec-les-comptes-à-problème), règle `RG-QA-03`

### US-40 : Appeler les mêmes règles par une API HTTP

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite appeler les mêmes règles par une API HTTP\
Afin de tester sans passer par l'écran.

**Description**

- L'API Node applique les mêmes règles que la boutique en ligne. Elle se lance avec `npm run server`, sur le port 3000.
- Elle est décrite au format OpenAPI, avec 44 opérations.
- Une erreur contient un titre, un statut et un code stable, par exemple `COUPON_EXPIRED`.
- Une requête qui modifie des données doit porter l'en-tête `X-Requested-With: qads`.
- Un champ inconnu est refusé. Un prix ne peut donc pas être envoyé par le client.
- L'API accepte 600 requêtes par minute, dont 10 connexions.

**Réponse**

- La réponse est au format JSON. Une erreur est au format `application/problem+json`.

**Critères d'acceptation**

**Scénario 1 – Vérifier que l'API répond** (`US-40-S1`)

ÉTANT DONNÉ l'API Node lancée\
QUAND le testeur envoie `GET /api/v1/health`\
ALORS la réponse est 200 avec le statut « ok »

**Scénario 2 – Prix envoyé par le client** (`US-40-S2`)

ÉTANT DONNÉ une demande de devis valide\
QUAND le testeur y ajoute un champ `price`\
ALORS la réponse est 400 avec le code `VALIDATION_ERROR`\
ET l'erreur nomme le champ `price`

**Scénario 3 – En-tête manquant** (`US-40-S3`)

ÉTANT DONNÉ l'API Node lancée\
QUAND le testeur envoie une connexion sans l'en-tête `X-Requested-With`\
ALORS la réponse est 403 avec le code `CSRF_HEADER_MISSING`

**Scénario 4 – Route protégée sans connexion** (`US-40-S4`)

ÉTANT DONNÉ un testeur non connecté\
QUAND il envoie `GET /api/v1/orders`\
ALORS la réponse est 401 avec le code `AUTH_REQUIRED`

**Scénario 5 – Commande rejouée** (`US-40-S5`)

ÉTANT DONNÉ une commande créée avec une clé `Idempotency-Key`\
QUAND le testeur renvoie la même requête avec la même clé\
ALORS la réponse est 200 avec la commande déjà créée\
ET aucune nouvelle commande n'existe

**Scénario 6 – Trop de connexions** (`US-40-S6`)

ÉTANT DONNÉ 10 connexions envoyées en moins d'une minute\
QUAND le testeur en envoie une onzième\
ALORS la réponse est 429 avec le code `RATE_LIMITED`

**Scénario 7 – Champ inconnu au nom particulier** (`US-40-S7`)

ÉTANT DONNÉ une demande de devis valide\
QUAND le testeur y ajoute un champ `constructor`\
ALORS la réponse est 400 avec le code `VALIDATION_ERROR`\
_Écart connu : EC-23_

**Scénario 8 – Devis d'un autre utilisateur** (`US-40-S8`)

ÉTANT DONNÉ un devis créé par un visiteur non connecté\
QUAND un client connecté commande avec ce devis\
ALORS la commande est refusée avec le code `QUOTE_NOT_FOUND`\
_Écart connu : EC-36_

**Référence :** [Contrats d'API](specs/SPECIFICATIONS_TECHNIQUES.md#4-contrats-dapi), règles `SEC-01`, `SEC-03`, `SEC-05`, `SEC-07`, `SEC-08`, `SEC-10`, `API-VAL-01`, `API-VAL-02`, `API-VAL-03`

### US-41 : Reprendre la main si l'application ne démarre pas

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite reprendre la main si l'application ne démarre pas\
Afin de ne pas rester bloqué.

**Description**

- La page n'est jamais blanche : un message de chargement s'affiche aussitôt.
- Des données locales anciennes ou abîmées sont ignorées, sans bloquer la boutique.
- Si le navigateur bloque le stockage, la boutique fonctionne en mémoire, le temps de la page.

**Affichage**

- L'écran d'erreur explique le problème, montre le détail technique et propose « Effacer les données locales et recharger ».

**Critères d'acceptation**

**Scénario 1 – Démarrage impossible** (`US-41-S1`)

ÉTANT DONNÉ une erreur technique au démarrage\
QUAND le testeur ouvre la boutique\
ALORS « L'application n'a pas pu démarrer » s'affiche\
ET le bouton « Effacer les données locales et recharger » est proposé

**Scénario 2 – Effacer les données locales** (`US-41-S2`)

ÉTANT DONNÉ l'écran d'erreur affiché\
QUAND le testeur clique sur « Effacer les données locales et recharger »\
ALORS les données de la boutique sont effacées du navigateur\
ET la page est rechargée

**Scénario 3 – Panier abîmé** (`US-41-S3`)

ÉTANT DONNÉ un panier illisible dans les données du navigateur\
QUAND le testeur ouvre la boutique\
ALORS la boutique s'affiche avec un panier vide

**Scénario 4 – Stockage bloqué** (`US-41-S4`)

ÉTANT DONNÉ un navigateur qui bloque le stockage\
QUAND le testeur ouvre la boutique avec `?qa=1`\
ALORS les produits s'affichent\
ET la barre QA indique « local (mémoire) »

**Référence :** [EF-QA-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-04--reprendre-après-un-démarrage-impossible), règles `WEB-BOOT-02`, `WEB-BOOT-03`, `WEB-BOOT-06`, `WEB-CART-04`

### US-54 : Consulter les e-mails simulés de la boutique

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite consulter les e-mails simulés de la boutique\
Afin de vérifier leur contenu et leur déclencheur.

**Description**

- Aucun e-mail réel ne part. La boutique garde les messages qu'elle aurait envoyés.
- Un e-mail est créé pour : l'inscription, l'accord à la newsletter, un changement de mot de passe, une commande confirmée, expédiée, livrée ou annulée, un retour demandé ou remboursé, un produit de retour en stock.
- Chaque client connecté voit seulement ses e-mails.
- Les scénarios de données ne contiennent aucun e-mail au départ.

**Affichage**

- Les e-mails vont du plus récent au plus ancien, dans la langue de l'interface.
- Chaque e-mail montre l'objet, le destinataire, la date, le texte et un lien vers la commande ou le produit.

**Critères d'acceptation**

**Scénario 1 – E-mail de confirmation** (`US-54-S1`)

ÉTANT DONNÉ `standard_user` sans e-mail\
QUAND il passe une commande de 37,80 €, puis ouvre « E-mails simulés »\
ALORS un e-mail affiche le numéro de la commande et « Merci pour votre commande d'un montant de 37,80 €. »

**Scénario 2 – Retour en stock** (`US-54-S2`)

ÉTANT DONNÉ `standard_user`, qui a demandé une alerte pour « Aroma Diffuser »\
QUAND l'administrateur passe le stock à 5\
ALORS `standard_user` reçoit un seul e-mail : « Aroma Diffuser est de retour en stock »

**Scénario 3 – Aucun e-mail** (`US-54-S3`)

ÉTANT DONNÉ un client sans événement\
QUAND il ouvre « E-mails simulés »\
ALORS « Aucun e-mail » s'affiche

**Scénario 4 – E-mails d'un autre client** (`US-54-S4`)

ÉTANT DONNÉ une commande de `standard_user`\
QUAND `premium_user` ouvre « E-mails simulés »\
ALORS l'e-mail de cette commande n'apparaît pas

**Scénario 5 – Changement de langue** (`US-54-S5`)

ÉTANT DONNÉ un e-mail de commande affiché en français\
QUAND le client passe l'interface en anglais\
ALORS l'objet et le texte de l'e-mail sont en anglais

**Scénario 6 – Visiteur non connecté** (`US-54-S6`)

ÉTANT DONNÉ un visiteur sans compte\
QUAND il clique sur « E-mails simulés »\
ALORS la page « Connexion » s'affiche

**Référence :** [EF-QA-06](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-06--consulter-les-e-mails-simulés), règles `API-MAIL-01` à `API-MAIL-04`, `WEB-MAIL-01`, `WEB-MAIL-02`

### US-55 : Suivre des exercices QA guidés

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite suivre des exercices QA guidés\
Afin de m'entraîner avec un objectif clair.

**Description**

- 16 exercices sont proposés, en 3 niveaux : débutant, intermédiaire et avancé.
- Chaque exercice donne un objectif, un compte et un point de départ. La solution n'est jamais donnée.
- La progression est gardée dans le navigateur. Aucun compte n'est nécessaire.

**Détail des champs**

- **Niveau :** liste, « Tous les niveaux » par défaut.
- **Fait :** une case par exercice, non cochée par défaut.

**Affichage**

- Le nombre d'exercices faits s'affiche en haut de la page.

**Critères d'acceptation**

**Scénario 1 – Voir tous les exercices** (`US-55-S1`)

ÉTANT DONNÉ un visiteur\
QUAND il clique sur « Exercices QA » dans le pied de page\
ALORS 16 exercices s'affichent\
ET « 0 exercice(s) fait(s) sur 16 » s'affiche

**Scénario 2 – Choisir un niveau** (`US-55-S2`)

ÉTANT DONNÉ la liste des exercices\
QUAND le testeur choisit « Débutant »\
ALORS 6 exercices s'affichent

**Scénario 3 – Garder la progression** (`US-55-S3`)

ÉTANT DONNÉ l'exercice « EXO-01 » coché\
QUAND le testeur recharge la page\
ALORS l'exercice est encore coché\
ET « 1 exercice(s) fait(s) sur 16 » s'affiche

**Scénario 4 – Commencer un exercice** (`US-55-S4`)

ÉTANT DONNÉ la liste des exercices\
QUAND le testeur clique sur « Commencer » pour l'exercice « EXO-02 »\
ALORS la page de départ de l'exercice, le panier, s'ouvre

**Référence :** [EF-QA-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-05--suivre-des-exercices-qa), règles `WEB-EXO-01`, `WEB-EXO-02`

### US-57 : Commander à nouveau les mêmes articles

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite commander à nouveau les mêmes articles\
Afin de les racheter sans les chercher.

**Description**

- Le bouton est disponible pour toutes les commandes, quel que soit leur statut.
- Les articles s'ajoutent au panier en cours, sans le vider.
- Les prix sont ceux du jour, pas ceux de l'ancienne commande.
- Les quantités sont limitées au stock et à 20 unités par produit.

**Affichage**

- Le panier s'ouvre après l'ajout. Le message nomme chaque article non ajouté ou réduit.

**Critères d'acceptation**

**Scénario 1 – Tous les articles disponibles** (`US-57-S1`)

ÉTANT DONNÉ la commande « ORD-HIST-0003 » : 2 « Practical QA Handbook » et 1 « Wireless Headphones »\
QUAND le client clique sur « Commander à nouveau »\
ALORS « Articles ajoutés au panier, au prix du jour. » s'affiche\
ET le panier contient ces 3 articles

**Scénario 2 – Panier déjà rempli** (`US-57-S2`)

ÉTANT DONNÉ 1 « Phone Stand » dans le panier\
QUAND le client clique sur « Commander à nouveau » pour la même commande\
ALORS le panier contient 4 articles, dont « Phone Stand »

**Scénario 3 – Article épuisé** (`US-57-S3`)

ÉTANT DONNÉ la même commande, avec « Wireless Headphones » épuisé\
QUAND le client clique sur « Commander à nouveau »\
ALORS les 2 « Practical QA Handbook » sont ajoutés\
ET le message indique « Non ajouté : Wireless Headphones »

**Scénario 4 – Stock partiel** (`US-57-S4`)

ÉTANT DONNÉ la même commande, avec un stock de 1 « Practical QA Handbook »\
QUAND le client clique sur « Commander à nouveau »\
ALORS le message indique « Quantité réduite : Practical QA Handbook. »

**Scénario 5 – Aucun article disponible** (`US-57-S5`)

ÉTANT DONNÉ la même commande, avec les 2 produits épuisés\
QUAND le client clique sur « Commander à nouveau »\
ALORS le panier ne change pas\
ET le détail de la commande reste affiché

**Référence :** [EF-SUIVI-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-04--commander-à-nouveau), règles `WEB-REORDER-01`, `WEB-REORDER-02`

### US-58 : Changer mon mot de passe

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite changer mon mot de passe\
Afin de protéger mon compte.

**Description**

- Le client doit donner son mot de passe actuel.
- Le nouveau mot de passe suit les règles de l'inscription et diffère de l'actuel.
- Les autres sessions du compte sont fermées. La session en cours reste ouverte.
- 5 erreurs sur le mot de passe actuel bloquent le compte 15 minutes, comme à la connexion.

**Détail des champs**

- **Mot de passe actuel :** obligatoire.
- **Nouveau mot de passe :** obligatoire, de 8 à 128 caractères, avec une lettre et un chiffre.
- **Confirmer le nouveau mot de passe :** obligatoire, identique au nouveau.

**Affichage**

- Le formulaire est en bas du profil. Il se vide après un succès.

**Critères d'acceptation**

**Scénario 1 – Changement réussi** (`US-58-S1`)

ÉTANT DONNÉ `standard_user` sur son profil\
QUAND il donne « demo123 », puis deux fois « nouveau2026 », et valide\
ALORS « Mot de passe modifié. » s'affiche\
ET le nouveau mot de passe permet de se connecter et l'ancien est refusé

**Scénario 2 – Mot de passe actuel faux** (`US-58-S2`)

ÉTANT DONNÉ `standard_user` sur son profil\
QUAND il donne un mot de passe actuel faux et valide\
ALORS « Identifiant ou mot de passe incorrect. Vérifiez votre saisie. » s'affiche\
ET le mot de passe ne change pas

**Scénario 3 – Même mot de passe** (`US-58-S3`)

ÉTANT DONNÉ un client dont le mot de passe est « nouveau2026 »\
QUAND il choisit à nouveau « nouveau2026 »\
ALORS « Certains champs sont invalides. Nouveau mot de passe : choisissez un mot de passe différent de l'actuel. » s'affiche

**Scénario 4 – Nouveau mot de passe trop court** (`US-58-S4`)

ÉTANT DONNÉ `standard_user` sur son profil\
QUAND il choisit « court1 » comme nouveau mot de passe\
ALORS « Certains champs sont invalides. Nouveau mot de passe : 8 caractères minimum, dont une lettre et un chiffre. » s'affiche

**Scénario 5 – Autre session fermée** (`US-58-S5`)

ÉTANT DONNÉ `standard_user` connecté dans deux navigateurs, avec l'API Node\
QUAND il change son mot de passe dans le premier\
ALORS le second navigateur demande de se reconnecter

**Scénario 6 – Trop d'erreurs** (`US-58-S6`)

ÉTANT DONNÉ 5 mots de passe actuels faux\
QUAND le client donne le bon\
ALORS « Trop de tentatives. Réessayez dans 15 minutes. » s'affiche

**Référence :** [EF-COMPTE-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-04--changer-son-mot-de-passe), règles `API-PWD-01`, `API-PWD-02`, `WEB-PWD-01`, `API-MAIL-01`

### US-60 : Modifier ou supprimer mon avis

**Priorité :** P2

**Résumé**

En tant que client,\
Je souhaite modifier ou supprimer mon avis\
Afin de corriger une erreur ou changer d'opinion.

**Description**

- Un client modifie ou supprime seulement son propre avis.
- Un avis modifié prend la date du jour. La note du produit est recalculée.
- La suppression est immédiate, sans confirmation. Le client peut ensuite publier un nouvel avis.

**Détail des champs**

- **Note :** liste, obligatoire, de 1 à 5 étoiles, préremplie.
- **Commentaire :** texte, obligatoire, de 3 à 500 caractères, prérempli.

**Affichage**

- Les boutons « Modifier mon avis » et « Supprimer mon avis » apparaissent seulement sous l'avis du client connecté.

**Critères d'acceptation**

**Scénario 1 – Modifier son avis** (`US-60-S1`)

ÉTANT DONNÉ un client qui a donné 1 étoile à « Automation Patterns »\
QUAND il passe la note à 5 étoiles et enregistre\
ALORS « Avis modifié. » s'affiche\
ET l'avis affiche 5 étoiles

**Scénario 2 – Annuler la modification** (`US-60-S2`)

ÉTANT DONNÉ le formulaire de modification ouvert\
QUAND le client clique sur « Annuler »\
ALORS l'avis d'origine s'affiche, sans changement

**Scénario 3 – Commentaire trop court** (`US-60-S3`)

ÉTANT DONNÉ le formulaire de modification ouvert\
QUAND le client enregistre un commentaire de 2 caractères\
ALORS l'avis n'est pas modifié

**Scénario 4 – Supprimer son avis** (`US-60-S4`)

ÉTANT DONNÉ un client qui a publié un avis\
QUAND il clique sur « Supprimer mon avis »\
ALORS « Avis supprimé. » s'affiche\
ET l'avis n'apparaît plus

**Scénario 5 – Avis d'un autre client** (`US-60-S5`)

ÉTANT DONNÉ un avis de `premium_user`\
QUAND `standard_user` ouvre la fiche\
ALORS aucun bouton ne permet de modifier ou de supprimer cet avis

**Référence :** [EF-PROD-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-05--modifier-ou-supprimer-son-avis), règles `API-REV-01`, `WEB-REVIEW-01`

## P3 : confort

### US-42 : Garder des produits en favoris

**Priorité :** P3

**Résumé**

En tant que client,\
Je souhaite garder des produits en favoris\
Afin de les retrouver plus tard.

**Description**

- Les favoris demandent un compte et restent d'une visite à l'autre.
- Le même bouton ♡ ajoute puis retire le favori.
- Un produit désactivé par l'administrateur n'est plus affiché dans les favoris.

**Affichage**

- La page « Favoris » montre les produits gardés, avec les mêmes cartes que la boutique.

**Critères d'acceptation**

**Scénario 1 – Ajouter un favori** (`US-42-S1`)

ÉTANT DONNÉ `standard_user` sur la boutique\
QUAND il clique sur ♡ sur la carte « 4K Action Camera »\
ALORS « Ajouté aux favoris. » s'affiche\
ET le produit est dans la page « Favoris »

**Scénario 2 – Retirer un favori** (`US-42-S2`)

ÉTANT DONNÉ « 4K Action Camera » dans les favoris\
QUAND le client clique à nouveau sur ♥\
ALORS « Retiré des favoris. » s'affiche

**Scénario 3 – Visiteur non connecté** (`US-42-S3`)

ÉTANT DONNÉ un visiteur sans compte\
QUAND il clique sur ♡\
ALORS « Connectez-vous pour enregistrer des favoris. » s'affiche

**Scénario 4 – Aucun favori** (`US-42-S4`)

ÉTANT DONNÉ un client sans favori\
QUAND il ouvre « Favoris »\
ALORS « Aucun favori » s'affiche

**Scénario 5 – Même note que dans la boutique** (`US-42-S5`)

ÉTANT DONNÉ un favori qui a reçu un seul avis, de 1 étoile\
QUAND le client ouvre « Favoris »\
ALORS la carte affiche la note 1 et 1 avis, comme dans la boutique\
_Écart connu : EC-17_

**Référence :** [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--gérer-ses-favoris), règles `WEB-CAT-04`, `API-CAT-05`, `RG-FAV-01`

### US-43 : Ajouter un favori au panier

**Priorité :** P3

**Résumé**

En tant que client,\
Je souhaite ajouter un favori au panier\
Afin de l'acheter sans le chercher.

**Description**

- « Déplacer vers le panier » ajoute 1 unité au panier et retire le produit des favoris.
- Un produit épuisé ne peut pas être déplacé.

**Affichage**

- Le bouton est sous chaque carte de la page « Favoris ».

**Critères d'acceptation**

**Scénario 1 – Déplacer un favori** (`US-43-S1`)

ÉTANT DONNÉ « Automation Patterns » dans les favoris et un panier vide\
QUAND le client clique sur « Déplacer vers le panier »\
ALORS le compteur du panier indique 1\
ET le produit n'est plus dans les favoris

**Scénario 2 – Favori épuisé** (`US-43-S2`)

ÉTANT DONNÉ « Aroma Diffuser », épuisé, dans les favoris\
QUAND le client ouvre « Favoris »\
ALORS le bouton « Déplacer vers le panier » est désactivé

**Référence :** [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--gérer-ses-favoris), règle `API-CAT-05`

### US-44 : Comparer jusqu'à trois produits

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite comparer jusqu'à trois produits\
Afin de choisir le plus adapté.

**Description**

- La comparaison accepte 3 produits au maximum, sans connexion.
- La sélection n'est pas enregistrée : un rechargement de la page la vide.

**Affichage**

- Le tableau compare le prix, la catégorie, la note, la disponibilité, le poids et la TVA.
- Le menu « Comparer » indique le nombre de produits choisis.

**Critères d'acceptation**

**Scénario 1 – Comparer deux produits** (`US-44-S1`)

ÉTANT DONNÉ un visiteur qui a choisi « 4K Action Camera » et « Ceramic Lamp »\
QUAND il ouvre « Comparer »\
ALORS le tableau affiche les 2 produits

**Scénario 2 – Quatrième produit** (`US-44-S2`)

ÉTANT DONNÉ 3 produits déjà choisis\
QUAND le visiteur clique sur « Comparer » sur un quatrième\
ALORS « Vous pouvez comparer 3 produits au maximum. » s'affiche

**Scénario 3 – Retirer un produit** (`US-44-S3`)

ÉTANT DONNÉ 2 produits dans le tableau\
QUAND le visiteur clique sur « Retirer » pour l'un d'eux\
ALORS il reste 1 produit dans le tableau

**Scénario 4 – Aucun produit choisi** (`US-44-S4`)

ÉTANT DONNÉ un visiteur sans sélection\
QUAND il ouvre « Comparer »\
ALORS « Aucun produit à comparer » s'affiche

**Référence :** [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-produits), règles `WEB-CAT-03`, `RG-COMP-01`

### US-45 : Retrouver les produits consultés récemment

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite retrouver les produits consultés récemment\
Afin de reprendre ma recherche.

**Description**

- La liste demande l'accord « Personnalisation » du bandeau de cookies.
- Elle garde les 4 derniers produits ouverts, du plus récent au plus ancien.
- Retirer l'accord efface la liste.

**Affichage**

- La partie « Consultés récemment » s'affiche en bas de la boutique.

**Critères d'acceptation**

**Scénario 1 – Produit consulté** (`US-45-S1`)

ÉTANT DONNÉ un visiteur qui a tout accepté\
QUAND il ouvre « 4K Action Camera », puis revient à la boutique\
ALORS « Consultés récemment » contient « 4K Action Camera »

**Scénario 2 – Cinquième produit** (`US-45-S2`)

ÉTANT DONNÉ 4 produits consultés\
QUAND le visiteur en ouvre un cinquième, puis revient à la boutique\
ALORS la liste contient 4 produits, et le plus ancien a disparu

**Scénario 3 – Sans accord** (`US-45-S3`)

ÉTANT DONNÉ un visiteur qui a tout refusé\
QUAND il ouvre une fiche, puis revient à la boutique\
ALORS « Consultés récemment » n'est pas affiché

**Scénario 4 – Accord retiré** (`US-45-S4`)

ÉTANT DONNÉ une liste de produits consultés\
QUAND le visiteur clique sur « Gérer mes cookies », puis sur « Tout refuser »\
ALORS la liste disparaît aussitôt\
_Écart connu : EC-39_

**Référence :** [EF-PROD-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-04--retrouver-les-produits-consultés-récemment), règles `WEB-RGPD-02`, `RG-PROD-02`

### US-46 : Demander à être prévenu d'un retour en stock

**Priorité :** P3

**Résumé**

En tant que client,\
Je souhaite demander à être prévenu d'un retour en stock\
Afin d'acheter un produit épuisé.

**Description**

- L'alerte est proposée seulement pour un produit épuisé, à un client connecté.
- Le client doit accepter d'être contacté. La case n'est jamais cochée d'avance.
- Quand le stock revient, le client reçoit un seul e-mail simulé (US-54).

**Détail des champs**

- **Accord de contact :** case obligatoire, non cochée par défaut.

**Affichage**

- Le formulaire remplace le bouton d'ajout au panier sur la fiche.

**Critères d'acceptation**

**Scénario 1 – Demander une alerte** (`US-46-S1`)

ÉTANT DONNÉ `standard_user` sur la fiche « Aroma Diffuser », épuisé\
QUAND il coche l'accord et clique sur « Me prévenir »\
ALORS « Alerte enregistrée. » s'affiche\
ET « Vous serez prévenu(e) dès le retour en stock. » s'affiche sur la fiche

**Scénario 2 – Accord non donné** (`US-46-S2`)

ÉTANT DONNÉ `standard_user` sur la même fiche, case non cochée\
QUAND il clique sur « Me prévenir »\
ALORS aucune alerte n'est enregistrée

**Scénario 3 – Visiteur non connecté** (`US-46-S3`)

ÉTANT DONNÉ un visiteur sans compte\
QUAND il ouvre la fiche « Aroma Diffuser »\
ALORS « Connectez-vous pour être prévenu(e) du retour en stock. » s'affiche

**Scénario 4 – Produit de retour en stock** (`US-46-S4`)

ÉTANT DONNÉ une alerte enregistrée pour « Aroma Diffuser »\
QUAND l'administrateur passe son stock à 5\
ALORS le client trouve un e-mail simulé qui annonce le retour en stock

**Scénario 5 – Produit disponible** (`US-46-S5`)

ÉTANT DONNÉ un produit en stock\
QUAND un client ouvre sa fiche\
ALORS aucun formulaire d'alerte n'est proposé

**Référence :** [EF-PROD-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-03--être-prévenu-dun-retour-en-stock), règles `API-CAT-04`, `WEB-PDP-02`, `API-MAIL-02`

### US-47 : Gagner des points et suivre mon niveau

**Priorité :** P3

**Résumé**

En tant que client,\
Je souhaite gagner des points et suivre mon niveau\
Afin de profiter de ma fidélité.

**Description**

- Chaque euro entier payé sur les articles rapporte 1 point au niveau Bronze, 1,25 au niveau Argent et 1,5 au niveau Or.
- Les points sont crédités quand la commande est livrée.
- Le niveau dépend des points gagnés sur 365 jours : Argent dès 500 points, Or dès 1 500.
- 100 points valent 5 €.

**Affichage**

- La page « Fidélité » montre le solde, sa valeur en euros, le niveau, les points manquants pour le niveau suivant et l'historique.

**Critères d'acceptation**

**Scénario 1 – Consulter son niveau** (`US-47-S1`)

ÉTANT DONNÉ `premium_user`, avec 620 points\
QUAND il ouvre « Fidélité »\
ALORS le solde est de 620 points et le niveau « Argent »\
ET « soit jusqu'à 30,00 € de réduction » s'affiche

**Scénario 2 – Points crédités à la livraison** (`US-47-S2`)

ÉTANT DONNÉ une commande de `standard_user` avec 89,99 € d'articles, « Expédiée »\
QUAND l'administrateur la passe à « Livrée »\
ALORS l'historique du client montre 89 points gagnés

**Scénario 3 – Limite entre Bronze et Argent** (`US-47-S3`)

ÉTANT DONNÉ un client avec 499 points gagnés sur 365 jours, puis un client avec 500 points\
QUAND chacun ouvre « Fidélité »\
ALORS le premier est au niveau « Bronze » et le second au niveau « Argent »

**Scénario 4 – Niveau maximal** (`US-47-S4`)

ÉTANT DONNÉ un client au niveau Or (scénario `loyalty-gold`)\
QUAND il ouvre « Fidélité »\
ALORS « Niveau maximal atteint » s'affiche

**Scénario 5 – Aucun mouvement** (`US-47-S5`)

ÉTANT DONNÉ un client sans commande livrée\
QUAND il ouvre « Fidélité »\
ALORS « Aucun mouvement pour le moment. » s'affiche

**Référence :** [EF-FID-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fid-01--gagner-et-utiliser-des-points-de-fidélité), règles `ENG-LOY-01`, `ENG-LOY-02`, `ENG-LOY-04`, `WEB-ACC-05`

### US-48 : Payer une partie de ma commande avec mes points

**Priorité :** P3

**Résumé**

En tant que client,\
Je souhaite payer une partie de ma commande avec mes points\
Afin de réduire le prix.

**Description**

- Les points s'utilisent par tranches de 100. 100 points donnent 5 € de remise.
- La remise est limitée au solde et à 30 % du montant des articles, après le code promo.
- Les points sont débités à la commande et rendus si elle est annulée.

**Détail des champs**

- **Points à utiliser :** nombre entier, facultatif, multiple de 100, 0 par défaut.

**Affichage**

- Le champ est à l'étape « Livraison et avantages », avec le solde du client.
- La remise a sa propre ligne « Points fidélité » dans le récapitulatif.

**Critères d'acceptation**

**Scénario 1 – Utiliser des points** (`US-48-S1`)

ÉTANT DONNÉ `premium_user`, avec 620 points et 1 « 4K Action Camera » à 129,99 €\
QUAND il utilise 600 points\
ALORS la remise est de 30,00 € et le total de 99,99 €

**Scénario 2 – Nombre qui n'est pas un multiple de 100** (`US-48-S2`)

ÉTANT DONNÉ `premium_user` à l'étape Livraison\
QUAND il saisit 150 points et continue\
ALORS « Utilisez vos points par tranches de 100. » s'affiche

**Scénario 3 – Solde insuffisant** (`US-48-S3`)

ÉTANT DONNÉ `premium_user`, avec 620 points\
QUAND il saisit 700 points et continue\
ALORS « Solde de points insuffisant. » s'affiche

**Scénario 4 – Plafond de 30 %** (`US-48-S4`)

ÉTANT DONNÉ `premium_user` avec 1 « Automation Patterns » à 32,90 €\
QUAND il saisit 200 points et continue\
ALORS « Maximum 100 points pour ce panier (30 % des articles). » s'affiche

**Scénario 5 – Points gardés pendant l'étape** (`US-48-S5`)

ÉTANT DONNÉ un client qui a saisi 100 points, sans valider l'étape\
QUAND il change le mode de livraison\
ALORS les 100 points saisis sont toujours affichés\
_Écart connu : EC-20_

**Référence :** [EF-FID-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fid-01--gagner-et-utiliser-des-points-de-fidélité), règles `ENG-LOY-03`, `API-CHK-01`

### US-49 : Consulter les ventes sur une période

**Priorité :** P3

**Résumé**

En tant qu'administrateur,\
Je souhaite consulter les ventes sur une période\
Afin de suivre l'activité.

**Description**

- La période va du premier jour du mois à aujourd'hui au départ.
- Le chiffre d'affaires exclut les commandes annulées et déduit les remboursements.

**Détail des champs**

- **Du, Au :** dates obligatoires. La date de début précède la date de fin ou lui est égale.

**Affichage**

- Le tableau de bord montre le chiffre d'affaires TTC et HT, le nombre de commandes, le panier moyen, les taux d'annulation et de retour, les ventes par catégorie et les 5 meilleures ventes.

**Critères d'acceptation**

**Scénario 1 – Mois en cours** (`US-49-S1`)

ÉTANT DONNÉ le scénario `order-history`, le 12 octobre 2026\
QUAND `admin_user` ouvre l'administration\
ALORS la période va du 1er au 12 octobre 2026\
ET 3 commandes et un chiffre d'affaires TTC de 159,77 € s'affichent\
ET le taux d'annulation est de 33,33 %

**Scénario 2 – Changer de période** (`US-49-S2`)

ÉTANT DONNÉ le même jeu de données\
QUAND `admin_user` choisit du 1er septembre au 31 octobre 2026\
ALORS 6 commandes s'affichent

**Scénario 3 – Dates inversées** (`US-49-S3`)

ÉTANT DONNÉ `admin_user` sur l'administration\
QUAND il choisit une date de début après la date de fin\
ALORS « La date de début doit précéder la date de fin. » s'affiche

**Scénario 4 – Aucune vente** (`US-49-S4`)

ÉTANT DONNÉ une période sans commande\
QUAND `admin_user` l'affiche\
ALORS « Aucune vente sur la période. » s'affiche

**Référence :** [EF-ADMIN-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-03--suivre-les-ventes-et-le-réapprovisionnement), règles `ENG-KPI-01`, `ENG-KPI-02`, `ENG-KPI-03`

### US-50 : Savoir quels produits réapprovisionner, et en quelle quantité

**Priorité :** P3

**Résumé**

En tant qu'administrateur,\
Je souhaite savoir quels produits réapprovisionner, et en quelle quantité\
Afin d'éviter les ruptures.

**Description**

- La suggestion s'appuie sur les ventes des 30 derniers jours et le stock actuel.
- Un produit est proposé quand son stock ne couvre plus 10 jours de ventes.
- La quantité suggérée couvre 40 jours de ventes. Un produit épuisé sans vente est suggéré à 5 unités.

**Affichage**

- Le tableau « Réapprovisionnement » montre le produit, le stock, le point de commande et la quantité suggérée.

**Critères d'acceptation**

**Scénario 1 – Produit épuisé sans vente** (`US-50-S1`)

ÉTANT DONNÉ le jeu de données de départ, avec « Aroma Diffuser » épuisé\
QUAND `admin_user` ouvre l'administration\
ALORS « Aroma Diffuser » est proposé avec 5 unités

**Scénario 2 – Produit réapprovisionné** (`US-50-S2`)

ÉTANT DONNÉ « Aroma Diffuser » dans la liste\
QUAND `admin_user` passe son stock à 30\
ALORS le produit n'est plus proposé\
ET « Aucun produit à réapprovisionner. » s'affiche

**Scénario 3 – Plusieurs ruptures** (`US-50-S3`)

ÉTANT DONNÉ le scénario `low-stock`, avec 4 produits épuisés\
QUAND `admin_user` ouvre l'administration\
ALORS ces 4 produits sont proposés

**Référence :** [EF-ADMIN-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-03--suivre-les-ventes-et-le-réapprovisionnement), règles `ENG-INV-01`, `ENG-INV-02`, `API-ADM-03`, `WEB-ADM-02`

### US-51 : Afficher la boutique en français ou en anglais

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite afficher la boutique en français ou en anglais\
Afin de la lire dans ma langue.

**Description**

- Deux langues existent : le français et l'anglais.
- La langue vient de l'adresse (`?lang=en`), puis du dernier choix, puis du navigateur. Sinon, c'est le français.
- Les dates et les montants suivent la langue. Les noms de produits restent en anglais.

**Affichage**

- Les boutons FR et EN sont dans l'en-tête de toutes les pages.

**Critères d'acceptation**

**Scénario 1 – Passer en anglais** (`US-51-S1`)

ÉTANT DONNÉ la boutique en français\
QUAND le visiteur clique sur « EN »\
ALORS les textes de l'interface s'affichent en anglais

**Scénario 2 – Langue gardée** (`US-51-S2`)

ÉTANT DONNÉ un visiteur qui a choisi l'anglais\
QUAND il recharge la page\
ALORS la boutique est toujours en anglais

**Scénario 3 – Langue de l'adresse** (`US-51-S3`)

ÉTANT DONNÉ un navigateur en français\
QUAND le visiteur ouvre la boutique avec `?lang=en`\
ALORS la boutique s'affiche en anglais

**Scénario 4 – Navigateur dans une autre langue** (`US-51-S4`)

ÉTANT DONNÉ un navigateur en allemand, sans choix enregistré\
QUAND le visiteur ouvre la boutique\
ALORS la boutique s'affiche en français

**Scénario 5 – Format des montants** (`US-51-S5`)

ÉTANT DONNÉ un produit à 129,99 € en français\
QUAND le visiteur passe en anglais\
ALORS le prix s'affiche « €129.99 »

**Référence :** [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue), règles `WEB-I18N-01`, `WEB-I18N-02`

### US-52 : Choisir un thème clair ou sombre

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite choisir un thème clair ou sombre\
Afin de lire confortablement.

**Description**

- Le thème clair est actif au départ. Le thème du système n'est pas pris en compte.
- Le choix est gardé dans le navigateur.
- Les textes gardent un contraste d'au moins 4,5:1 dans les deux thèmes.

**Affichage**

- Le bouton est dans l'en-tête : « Mode sombre » ou « Mode clair », selon le thème actif.

**Critères d'acceptation**

**Scénario 1 – Activer le mode sombre** (`US-52-S1`)

ÉTANT DONNÉ la boutique en thème clair\
QUAND le visiteur clique sur « Mode sombre »\
ALORS « Mode sombre activé » s'affiche\
ET le bouton propose maintenant « Mode clair »

**Scénario 2 – Thème gardé** (`US-52-S2`)

ÉTANT DONNÉ le mode sombre activé\
QUAND le visiteur recharge la page\
ALORS le mode sombre est toujours actif

**Scénario 3 – Revenir au thème clair** (`US-52-S3`)

ÉTANT DONNÉ le mode sombre activé\
QUAND le visiteur clique sur « Mode clair »\
ALORS « Mode clair activé » s'affiche

**Référence :** [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue), règles `RG-PREF-01`, `WEB-ACC-03`

### US-53 : Choisir le tri et le nombre de produits par page par défaut

**Priorité :** P3

**Résumé**

En tant que client,\
Je souhaite choisir le tri et le nombre de produits par page par défaut\
Afin de retrouver mes habitudes.

**Description**

- Les préférences s'appliquent à la boutique et sont gardées dans le navigateur.
- Elles restent actives après un rechargement de la page.

**Détail des champs**

- **Tri par défaut :** liste de 6 tris, « Nom (A → Z) » au départ.
- **Produits par page :** liste, 4, 8 ou 16, 8 au départ.

**Affichage**

- La page « Préférences » est dans l'en-tête, une fois connecté.

**Critères d'acceptation**

**Scénario 1 – Enregistrer ses préférences** (`US-53-S1`)

ÉTANT DONNÉ un client sur « Préférences »\
QUAND il choisit « Prix croissant » et 4 produits par page, puis enregistre\
ALORS « Préférences enregistrées. » s'affiche\
ET la boutique affiche 4 produits, du moins cher au plus cher

**Scénario 2 – Préférences gardées** (`US-53-S2`)

ÉTANT DONNÉ les mêmes préférences enregistrées\
QUAND le client recharge la page\
ALORS la boutique affiche toujours 4 produits, triés par « Prix croissant »

**Référence :** [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue), règles `WEB-ACC-03`, `WEB-CAT-02`

## Récapitulatif

| Priorité  | User stories | Scénarios |
| --------- | ------------ | --------- |
| P1        | 11           | 66        |
| P2        | 35           | 163       |
| P3        | 12           | 47        |
| **Total** | **58**       | **276**   |

| User story | Priorité | Scénarios | Spécification                                                                                                  | Règles                                                                                                | Écarts connus |
| ---------- | -------- | --------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------- |
| US-01      | P1       | 6         | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                          | `ENG-CAT-01`, `ENG-CAT-02`, `ENG-CAT-05`, `API-CAT-01`, `API-CAT-02`                                  | —             |
| US-02      | P1       | 6         | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                          | `ENG-CAT-03`                                                                                          | —             |
| US-03      | P1       | 6         | [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit)                   | `WEB-PDP-01`, `WEB-PDP-03`, `RG-PROD-01`                                                              | EC-38         |
| US-04      | P1       | 5         | [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit)                   | `WEB-PDP-01`, `RG-PROD-01`                                                                            | —             |
| US-05      | P1       | 6         | [EF-PANIER-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-01--gérer-son-panier)                          | `ENG-QUOTE-01`, `WEB-CART-02`, `WEB-CART-05`                                                          | EC-22         |
| US-06      | P1       | 4         | [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total)          | `ENG-VAT-01`, `ENG-VAT-02`, `ENG-VAT-03`, `ENG-MONEY-01`, `ENG-MONEY-02`, `WEB-CART-01`, `API-CHK-01` | —             |
| US-07      | P1       | 6         | [EF-COMPTE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-01--créer-un-compte)                           | `API-AUTH-01`, `API-AUTH-02`, `WEB-ACC-02`, `WEB-FORM-01`                                             | —             |
| US-08      | P1       | 8         | [EF-COMPTE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-02--se-connecter-et-se-déconnecter)            | `API-AUTH-03`, `API-AUTH-04`, `WEB-ACC-01`                                                            | —             |
| US-09      | P1       | 8         | [EF-CMD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cmd-01--passer-une-commande)                             | `WEB-CHK-01` à `WEB-CHK-06`, `API-CHK-03`, `API-CHK-04`, `RG-CMD-01`                                  | —             |
| US-10      | P1       | 7         | [EF-PAIE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-paie-01--payer-sa-commande)                             | `API-CHK-05`                                                                                          | EC-19         |
| US-11      | P1       | 4         | [EF-SUIVI-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-01--consulter-ses-commandes-et-ses-factures)     | `API-ORD-01`, `WEB-ORD-01`, `WEB-ORD-02`                                                              | —             |
| US-12      | P2       | 6         | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                          | `ENG-CAT-03`, `API-CAT-01`, `WEB-CAT-02`                                                              | —             |
| US-13      | P2       | 5         | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                          | `ENG-CAT-03`, `API-CAT-01`                                                                            | —             |
| US-14      | P2       | 7         | [EF-PANIER-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-02--utiliser-un-code-promo)                    | `ENG-DISC-01` à `ENG-DISC-06`                                                                         | —             |
| US-15      | P2       | 6         | [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total)          | `ENG-SHIP-01`, `ENG-SHIP-02`                                                                          | —             |
| US-16      | P2       | 5         | [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total)          | `ENG-SHIP-03`, `ENG-SHIP-04`, `ENG-TIME-01`                                                           | EC-15         |
| US-17      | P2       | 4         | [EF-PANIER-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-01--gérer-son-panier)                          | `WEB-CART-03`, `WEB-CART-04`                                                                          | —             |
| US-18      | P2       | 3         | [EF-SUIVI-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-02--annuler-une-commande)                        | `ENG-ORD-01`, `API-CHK-02`, `API-MAIL-01`                                                             | —             |
| US-19      | P2       | 4         | [EF-SUIVI-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-03--retourner-des-articles)                      | `ENG-RET-01` à `ENG-RET-04`                                                                           | —             |
| US-20      | P2       | 4         | [EF-SUIVI-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-03--retourner-des-articles)                      | `ENG-RET-01`, `API-ORD-02`, `RG-SUIVI-01`, `API-MAIL-01`                                              | —             |
| US-21      | P2       | 5         | [EF-SUIVI-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-01--consulter-ses-commandes-et-ses-factures)     | `ENG-ORD-02`, `API-ORD-01`, `ENG-TIME-01`, `ENG-VAT-02`                                               | —             |
| US-22      | P2       | 4         | [EF-PAIE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-paie-02--payer-en-3-ou-4-fois)                          | `ENG-INST-01`, `ENG-INST-02`, `ENG-INST-03`, `ENG-TIME-02`                                            | —             |
| US-23      | P2       | 4         | [EF-COMPTE-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-03--modifier-son-profil)                       | `API-ACC-01`, `RG-COMPTE-01`, `WEB-ACC-03`, `WEB-FORM-01`                                             | —             |
| US-24      | P2       | 4         | [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit)                   | `ENG-CAT-04`, `WEB-SEC-01`                                                                            | —             |
| US-25      | P2       | 5         | [EF-PROD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-02--donner-un-avis)                                | `API-CAT-03`                                                                                          | —             |
| US-26      | P2       | 6         | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--choisir-ses-cookies)                           | `WEB-RGPD-01`, `WEB-RGPD-03`, `ENG-PRIV-03`, `API-ACC-02`                                             | —             |
| US-27      | P2       | 4         | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données)            | `API-ACC-03`, `API-MAIL-03`                                                                           | —             |
| US-28      | P2       | 3         | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données)            | `API-ACC-02`, `WEB-ACC-04`, `API-MAIL-03`                                                             | —             |
| US-29      | P2       | 4         | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données)            | `API-ACC-04`, `RG-CMD-04`                                                                             | EC-24         |
| US-30      | P2       | 3         | [EF-RGPD-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-03--lire-la-politique-de-confidentialité)          | `RG-RGPD-01`                                                                                          | —             |
| US-31      | P2       | 5         | [Section 11](specs/SPECIFICATIONS_FONCTIONNELLES.md#11-exigences-non-fonctionnelles-visibles)                  | `RG-PREF-02`, `WEB-NAV-02`, `WEB-FORM-01`, `RG-CMD-06`                                                | EC-14         |
| US-32      | P2       | 6         | [EF-ADMIN-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-01--gérer-les-produits)                          | `API-ADM-01`, `API-CAT-02`, `WEB-ADM-01`, `API-MAIL-02`                                               | EC-16, EC-18  |
| US-33      | P2       | 4         | [EF-ADMIN-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-02--suivre-les-commandes)                        | `API-ADM-02`, `ENG-ORD-01`, `RG-ADMIN-01`, `API-MAIL-01`                                              | —             |
| US-34      | P2       | 3         | [EF-ADMIN-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-02--suivre-les-commandes)                        | `API-ORD-02`, `RG-ADMIN-01`, `ENG-RET-04`                                                             | —             |
| US-35      | P2       | 4         | [EF-ADMIN-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-04--purger-les-données-anciennes)                | `ENG-PRIV-01`, `ENG-PRIV-02`, `API-ADM-04`, `API-ADM-05`                                              | EC-34         |
| US-36      | P2       | 4         | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--préparer-un-état-de-test)                          | `API-SYS-01`, `API-SYS-02`, `API-SYS-03`, `API-SYS-04`, `WEB-QA-02`                                   | —             |
| US-37      | P2       | 5         | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--préparer-un-état-de-test)                          | `WEB-QA-01`, `WEB-QA-02`, `API-SYS-02`, `API-MAIL-04`, `RG-QA-01`                                     | —             |
| US-38      | P2       | 5         | [EF-QA-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-02--simuler-lenteur-et-pannes)                         | `WEB-QA-03`, `RG-QA-02`                                                                               | —             |
| US-39      | P2       | 3         | [EF-QA-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-03--sentraîner-avec-les-comptes-à-problème)            | `RG-QA-03`                                                                                            | —             |
| US-40      | P2       | 8         | [Contrats d'API](specs/SPECIFICATIONS_TECHNIQUES.md#4-contrats-dapi)                                           | `SEC-01`, `SEC-03`, `SEC-05`, `SEC-07`, `SEC-08`, `SEC-10`, `API-VAL-01`, `API-VAL-02`, `API-VAL-03`  | EC-23, EC-36  |
| US-41      | P2       | 4         | [EF-QA-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-04--reprendre-après-un-démarrage-impossible)           | `WEB-BOOT-02`, `WEB-BOOT-03`, `WEB-BOOT-06`, `WEB-CART-04`                                            | —             |
| US-54      | P2       | 6         | [EF-QA-06](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-06--consulter-les-e-mails-simulés)                     | `API-MAIL-01` à `API-MAIL-04`, `WEB-MAIL-01`, `WEB-MAIL-02`                                           | —             |
| US-55      | P2       | 4         | [EF-QA-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-05--suivre-des-exercices-qa)                           | `WEB-EXO-01`, `WEB-EXO-02`                                                                            | —             |
| US-57      | P2       | 5         | [EF-SUIVI-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-04--commander-à-nouveau)                         | `WEB-REORDER-01`, `WEB-REORDER-02`                                                                    | —             |
| US-58      | P2       | 6         | [EF-COMPTE-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-04--changer-son-mot-de-passe)                  | `API-PWD-01`, `API-PWD-02`, `WEB-PWD-01`, `API-MAIL-01`                                               | —             |
| US-60      | P2       | 5         | [EF-PROD-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-05--modifier-ou-supprimer-son-avis)                | `API-REV-01`, `WEB-REVIEW-01`                                                                         | —             |
| US-42      | P3       | 5         | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--gérer-ses-favoris)                               | `WEB-CAT-04`, `API-CAT-05`, `RG-FAV-01`                                                               | EC-17         |
| US-43      | P3       | 2         | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--gérer-ses-favoris)                               | `API-CAT-05`                                                                                          | —             |
| US-44      | P3       | 4         | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-produits)                         | `WEB-CAT-03`, `RG-COMP-01`                                                                            | —             |
| US-45      | P3       | 4         | [EF-PROD-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-04--retrouver-les-produits-consultés-récemment)    | `WEB-RGPD-02`, `RG-PROD-02`                                                                           | EC-39         |
| US-46      | P3       | 5         | [EF-PROD-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-03--être-prévenu-dun-retour-en-stock)              | `API-CAT-04`, `WEB-PDP-02`, `API-MAIL-02`                                                             | —             |
| US-47      | P3       | 5         | [EF-FID-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fid-01--gagner-et-utiliser-des-points-de-fidélité)       | `ENG-LOY-01`, `ENG-LOY-02`, `ENG-LOY-04`, `WEB-ACC-05`                                                | —             |
| US-48      | P3       | 5         | [EF-FID-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fid-01--gagner-et-utiliser-des-points-de-fidélité)       | `ENG-LOY-03`, `API-CHK-01`                                                                            | EC-20         |
| US-49      | P3       | 4         | [EF-ADMIN-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-03--suivre-les-ventes-et-le-réapprovisionnement) | `ENG-KPI-01`, `ENG-KPI-02`, `ENG-KPI-03`                                                              | —             |
| US-50      | P3       | 3         | [EF-ADMIN-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-03--suivre-les-ventes-et-le-réapprovisionnement) | `ENG-INV-01`, `ENG-INV-02`, `API-ADM-03`, `WEB-ADM-02`                                                | —             |
| US-51      | P3       | 5         | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue)                | `WEB-I18N-01`, `WEB-I18N-02`                                                                          | —             |
| US-52      | P3       | 3         | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue)                | `RG-PREF-01`, `WEB-ACC-03`                                                                            | —             |
| US-53      | P3       | 2         | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue)                | `WEB-ACC-03`, `WEB-CAT-02`                                                                            | —             |
