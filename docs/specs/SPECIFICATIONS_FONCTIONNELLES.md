# Spécifications fonctionnelles : QA Demo Store

| Élément                  | Valeur                 |
| ------------------------ | ---------------------- |
| Version de l'application | 2.1.0                  |
| Commit analysé           | `de8becc` (18/10/2026) |
| Date                     | 27/12/2026             |
| Statut                   | Brouillon à valider    |

> Ce document décrit l'application **telle qu'elle fonctionne** avec un compte normal. Les écarts (`EC-nn`) sont dans [ECARTS_ET_QUESTIONS.md](ECARTS_ET_QUESTIONS.md), la partie technique dans [SPECIFICATIONS_TECHNIQUES.md](SPECIFICATIONS_TECHNIQUES.md).
>
> Les défauts volontaires des comptes à problème ne sont ni des écarts, ni décrits en détail : à vous de les trouver.

**Sommaire**

- [1. Présentation](#1-présentation)
  - [1.1 Objectif](#11-objectif)
  - [1.2 Utilisateurs et besoins](#12-utilisateurs-et-besoins)
  - [1.3 Périmètre](#13-périmètre)
- [2. Glossaire](#2-glossaire)
- [3. Rôles et droits](#3-rôles-et-droits)
- [4. Carte des écrans](#4-carte-des-écrans)
- [5. Fonctionnalités](#5-fonctionnalités)
  - [5.1 Catalogue](#51-catalogue)
    - [EF-CAT-01 : Parcourir le catalogue](#ef-cat-01--parcourir-le-catalogue)
  - [5.2 Fiche produit](#52-fiche-produit)
    - [EF-PROD-01 : Consulter une fiche produit](#ef-prod-01--consulter-une-fiche-produit)
    - [EF-PROD-02 : Donner un avis](#ef-prod-02--donner-un-avis)
    - [EF-PROD-03 : Être prévenu d'un retour en stock](#ef-prod-03--être-prévenu-dun-retour-en-stock)
    - [EF-PROD-04 : Retrouver les produits consultés récemment](#ef-prod-04--retrouver-les-produits-consultés-récemment)
    - [EF-PROD-05 : Modifier ou supprimer son avis](#ef-prod-05--modifier-ou-supprimer-son-avis)
  - [5.3 Favoris](#53-favoris)
    - [EF-FAV-01 : Gérer ses favoris](#ef-fav-01--gérer-ses-favoris)
  - [5.4 Comparateur](#54-comparateur)
    - [EF-COMP-01 : Comparer des produits](#ef-comp-01--comparer-des-produits)
  - [5.5 Panier](#55-panier)
    - [EF-PANIER-01 : Gérer son panier](#ef-panier-01--gérer-son-panier)
    - [EF-PANIER-02 : Utiliser un code promo](#ef-panier-02--utiliser-un-code-promo)
    - [EF-PANIER-03 : Estimer la livraison et le total](#ef-panier-03--estimer-la-livraison-et-le-total)
  - [5.6 Commande](#56-commande)
    - [EF-CMD-01 : Passer une commande](#ef-cmd-01--passer-une-commande)
  - [5.7 Paiement](#57-paiement)
    - [EF-PAIE-01 : Payer sa commande](#ef-paie-01--payer-sa-commande)
    - [EF-PAIE-02 : Payer en 3 ou 4 fois](#ef-paie-02--payer-en-3-ou-4-fois)
  - [5.8 Suivi des commandes](#58-suivi-des-commandes)
    - [EF-SUIVI-01 : Consulter ses commandes et ses factures](#ef-suivi-01--consulter-ses-commandes-et-ses-factures)
    - [EF-SUIVI-02 : Annuler une commande](#ef-suivi-02--annuler-une-commande)
    - [EF-SUIVI-03 : Retourner des articles](#ef-suivi-03--retourner-des-articles)
    - [EF-SUIVI-04 : Commander à nouveau](#ef-suivi-04--commander-à-nouveau)
  - [5.9 Compte](#59-compte)
    - [EF-COMPTE-01 : Créer un compte](#ef-compte-01--créer-un-compte)
    - [EF-COMPTE-02 : Se connecter et se déconnecter](#ef-compte-02--se-connecter-et-se-déconnecter)
    - [EF-COMPTE-03 : Modifier son profil](#ef-compte-03--modifier-son-profil)
    - [EF-COMPTE-04 : Changer son mot de passe](#ef-compte-04--changer-son-mot-de-passe)
  - [5.10 Fidélité](#510-fidélité)
    - [EF-FID-01 : Gagner et utiliser des points de fidélité](#ef-fid-01--gagner-et-utiliser-des-points-de-fidélité)
  - [5.11 Données personnelles](#511-données-personnelles)
    - [EF-RGPD-01 : Choisir ses cookies](#ef-rgpd-01--choisir-ses-cookies)
    - [EF-RGPD-02 : Exercer ses droits sur ses données](#ef-rgpd-02--exercer-ses-droits-sur-ses-données)
    - [EF-RGPD-03 : Lire la politique de confidentialité](#ef-rgpd-03--lire-la-politique-de-confidentialité)
  - [5.12 Administration](#512-administration)
    - [EF-ADMIN-01 : Gérer les produits](#ef-admin-01--gérer-les-produits)
    - [EF-ADMIN-02 : Suivre les commandes](#ef-admin-02--suivre-les-commandes)
    - [EF-ADMIN-03 : Suivre les ventes et le réapprovisionnement](#ef-admin-03--suivre-les-ventes-et-le-réapprovisionnement)
    - [EF-ADMIN-04 : Purger les données anciennes](#ef-admin-04--purger-les-données-anciennes)
  - [5.13 Préférences](#513-préférences)
    - [EF-PREF-01 : Régler l'affichage et la langue](#ef-pref-01--régler-laffichage-et-la-langue)
  - [5.14 Outils QA](#514-outils-qa)
    - [EF-QA-01 : Préparer un état de test](#ef-qa-01--préparer-un-état-de-test)
    - [EF-QA-02 : Simuler lenteur et pannes](#ef-qa-02--simuler-lenteur-et-pannes)
    - [EF-QA-03 : S'entraîner avec les comptes à problème](#ef-qa-03--sentraîner-avec-les-comptes-à-problème)
    - [EF-QA-04 : Reprendre après un démarrage impossible](#ef-qa-04--reprendre-après-un-démarrage-impossible)
    - [EF-QA-05 : Suivre des exercices QA](#ef-qa-05--suivre-des-exercices-qa)
    - [EF-QA-06 : Consulter les e-mails simulés](#ef-qa-06--consulter-les-e-mails-simulés)
- [6. Cycle de vie d'une commande](#6-cycle-de-vie-dune-commande)
- [7. Règles transverses](#7-règles-transverses)
- [8. Catalogue des messages](#8-catalogue-des-messages)
  - [8.1 Erreurs du back-end](#81-erreurs-du-back-end)
  - [8.2 Autres messages, états vides et confirmations](#82-autres-messages-états-vides-et-confirmations)
  - [8.3 Formats rappelés dans les messages](#83-formats-rappelés-dans-les-messages)
- [9. RGPD](#9-rgpd)
  - [9.1 Durées de conservation](#91-durées-de-conservation)
  - [9.2 Droits de l'utilisateur](#92-droits-de-lutilisateur)
- [10. Données de test](#10-données-de-test)
  - [10.1 Comptes](#101-comptes)
  - [10.2 Cartes](#102-cartes)
  - [10.3 Codes promo](#103-codes-promo)
  - [10.4 Tarifs de livraison](#104-tarifs-de-livraison)
  - [10.5 Produits](#105-produits)
  - [10.6 Scénarios](#106-scénarios)
- [11. Exigences non fonctionnelles visibles](#11-exigences-non-fonctionnelles-visibles)

**Marqueurs de preuve**

| Marqueur            | Sens                                                                   |
| ------------------- | ---------------------------------------------------------------------- |
| `[Vérifié]`         | Observé par un test du dépôt ou par une exécution pendant la rédaction |
| `[Lu dans le code]` | Lu dans le code, non exécuté                                           |
| `[À confirmer]`     | Non établi, repris dans le fichier des écarts                          |

## 1. Présentation

### 1.1 Objectif

QA Demo Store est une boutique en ligne fictive. Elle sert de **terrain d'entraînement QA** : son parcours d'achat, ses règles au centime, ses comptes défectueux et ses outils de simulation existent pour être testés.

### 1.2 Utilisateurs et besoins

| Profil         | Besoin                                                                       |
| -------------- | ---------------------------------------------------------------------------- |
| Visiteur       | Parcourir la boutique et remplir un panier                                   |
| Client         | Commander, suivre ses commandes, gérer son compte et ses données             |
| Administrateur | Gérer les produits, les commandes et les indicateurs                         |
| Testeur        | Préparer un état précis, provoquer des erreurs, comparer au résultat attendu |

### 1.3 Périmètre

| Inclus                                      | Exclu                                                |
| ------------------------------------------- | ---------------------------------------------------- |
| Catalogue, panier, commande, suivi, retours | Paiement réel                                        |
| Compte, fidélité, RGPD                      | Envoi de vrais e-mails : ils sont simulés (EF-QA-06) |
| Administration                              | Création ou suppression de produits                  |
| Outils QA et comptes à problème             | Tests Playwright (dépôt séparé)                      |

Les règles déjà numérotées (`ENG`, `API`, `WEB`, `SEC`, `FAULT`) sont résumées ici. Les énoncés complets et les exemples au centime restent dans [regles-metier.md](regles-metier.md). Une règle `RG` est propre à ce document.

## 2. Glossaire

| Terme                 | Définition                                                                     |
| --------------------- | ------------------------------------------------------------------------------ |
| **TTC, HT**           | Prix avec et sans la TVA                                                       |
| **Devis**             | Total calculé par le back-end, valable 15 minutes. Il sert à créer la commande |
| **Prorata**           | Répartition d'un montant en proportion de chaque part                          |
| **Code promo**        | Mot saisi dans le panier pour obtenir une remise                               |
| **Zone**              | Groupe de pays : FR (France et Monaco), UE (26 autres États), Monde            |
| **Jour ouvré**        | Jour hors week-end et hors jour férié français                                 |
| **Rétractation**      | Droit de rendre un achat dans les 14 jours après la livraison                  |
| **Échéancier**        | Dates et montants d'un paiement en plusieurs fois                              |
| **Point de commande** | Niveau de stock sous lequel il faut recommander                                |
| **Idempotence**       | Propriété d'une action qui, répétée, ne change rien de plus                    |
| **Pseudonyme**        | Code qui remplace un nom                                                       |
| **Purge**             | Suppression des données dont la durée de conservation est dépassée             |
| **Back-end**          | Partie qui calcule et enregistre. Elle tourne dans la page ou sur l'API Node   |
| **Scénario**          | Jeu de données de départ                                                       |
| **Graine**            | Nombre qui rend les identifiants prévisibles                                   |
| **Compte à problème** | Compte de démo qui contient des défauts volontaires                            |

## 3. Rôles et droits

| Écran ou action                                              | Visiteur | Client      | Administrateur          | Sinon                                   |
| ------------------------------------------------------------ | -------- | ----------- | ----------------------- | --------------------------------------- |
| Boutique, fiche, comparateur, panier, politique, préférences | Oui      | Oui         | Oui                     | —                                       |
| Favoris, avis, alerte de stock                               | Non      | Oui         | Oui                     | Message ou lien de connexion            |
| Commande, commandes, facture                                 | Non      | Les siennes | Toutes par leur adresse | Connexion, ou « Commande introuvable. » |
| Profil, fidélité, mes données                                | Non      | Oui         | Oui                     | Connexion                               |
| Administration                                               | Non      | Non         | Oui                     | Connexion, ou « Accès refusé »          |
| Barre QA et réinitialisation                                 | Oui      | Oui         | Oui                     | —                                       |

L'administrateur peut aussi acheter, comme un client.

## 4. Carte des écrans

```mermaid
flowchart LR
  products["Boutique"] --> product["Fiche produit"]
  products --> compare["Comparateur"]
  products --> cart["Panier"]
  product --> cart
  wishlist["Favoris"] --> cart
  cart --> login["Connexion"]
  cart --> checkout["Commande"]
  login --> checkout
  login --> register["Inscription"]
  checkout --> confirmation["Confirmation"]
  confirmation --> order["Détail de commande"]
  orders["Mes commandes"] --> order
  order --> invoice["Facture"]
```

| Vue                          | Adresse               | Accès                                 | Rôle requis    |
| ---------------------------- | --------------------- | ------------------------------------- | -------------- |
| Boutique                     | `#/products`          | Menu, logo                            | Aucun          |
| Fiche produit                | `#/products/<id>`     | Carte de produit                      | Aucun          |
| Comparateur                  | `#/compare`           | Menu                                  | Aucun          |
| Panier                       | `#/cart`              | Menu                                  | Aucun          |
| Connexion                    | `#/login`             | En-tête                               | Aucun          |
| Inscription                  | `#/register`          | Menu, connexion                       | Aucun          |
| Politique de confidentialité | `#/privacy`           | Pied de page                          | Aucun          |
| Préférences                  | `#/preferences`       | En-tête une fois connecté, ou adresse | Aucun          |
| Commande                     | `#/checkout`          | Panier                                | Client         |
| Confirmation                 | `#/confirmation/<id>` | Fin de commande                       | Client         |
| Mes commandes                | `#/orders`            | Menu                                  | Client         |
| Détail de commande           | `#/orders/<id>`       | Mes commandes                         | Client         |
| Facture                      | `#/invoice/<id>`      | Mes commandes                         | Client         |
| Favoris                      | `#/wishlist`          | Menu                                  | Client         |
| Profil                       | `#/profile`           | Menu                                  | Client         |
| Fidélité                     | `#/loyalty`           | Menu                                  | Client         |
| Mes données                  | `#/my-data`           | Menu                                  | Client         |
| E-mails simulés              | `#/emails`            | Pied de page                          | Client         |
| Exercices QA                 | `#/exercises`         | Pied de page                          | Aucun          |
| Administration               | `#/admin`             | Menu                                  | Administrateur |
| Accès refusé                 | `#/forbidden`         | Automatique                           | Aucun          |
| Page introuvable             | Toute autre adresse   | Automatique                           | Aucun          |

Les vues Préférences et Accès refusé ne figuraient pas dans la liste de départ du prompt. Elles ont été ajoutées après lecture du code.

## 5. Fonctionnalités

### 5.1 Catalogue

#### EF-CAT-01 : Parcourir le catalogue

**Besoin.** En tant que visiteur, je veux chercher, filtrer et trier les produits afin de trouver celui qui m'intéresse.

**Accès.** Vue Boutique, `#/products`.

**Préconditions.** Aucune.

**Parcours nominal**

1. L'utilisateur saisit une recherche ou choisit des filtres.
2. Changer une liste (catégorie, note, tri, nombre par page) relance la recherche. Les champs texte et la case « En stock uniquement » attendent le bouton « Appliquer ».
3. Le système affiche le nombre de produits, les cartes et la pagination.
4. « Réinitialiser les filtres » efface les filtres, mais garde le tri et le nombre par page.

**Parcours alternatifs et erreurs**

| Cas            | Déclencheur          | Comportement attendu | Message exact            | Code d'erreur  |
| -------------- | -------------------- | -------------------- | ------------------------ | -------------- |
| Aucun résultat | Filtres trop stricts | État vide            | « Aucun produit trouvé » | —              |
| Panne          | Erreur de l'API      | État `error`         | Selon l'erreur           | Voir section 8 |

**Champs**

| Champ               | Obligatoire | Format et valeurs                | Valeur par défaut | Contrôle                         |
| ------------------- | ----------- | -------------------------------- | ----------------- | -------------------------------- |
| Rechercher          | Non         | Texte, 100 caractères au maximum | Vide              | À l'envoi                        |
| Catégorie           | Non         | 7 catégories                     | Toutes            | Liste                            |
| Prix min. et max.   | Non         | Euros, à partir de 0             | Vide              | Une valeur illisible est ignorée |
| Note                | Non         | Toutes, 3+, 4+, 4,5+             | Toutes            | Liste                            |
| Trier par           | Oui         | 6 tris                           | Nom (A → Z)       | Liste                            |
| Par page            | Oui         | 4, 8, 16                         | 8                 | Liste                            |
| En stock uniquement | Non         | Case                             | Non cochée        | —                                |

**Règles de gestion**

| ID           | Règle                                                                                                                                                      | Source                                              | Preuve    |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | --------- |
| `ENG-CAT-01` | Le prix promotionnel s'applique du premier au dernier jour de la promotion inclus. En dehors, le prix de référence s'applique                              | `src/engine/catalog.js`, `effectivePrice`           | [Vérifié] |
| `ENG-CAT-02` | Le pourcentage de remise affiché est arrondi à l'entier                                                                                                    | `src/engine/catalog.js`, `promotionPercent`         | [Vérifié] |
| `ENG-CAT-03` | La recherche porte sur le nom, la description, la catégorie et la référence, sans tenir compte de la casse. Le filtre de prix utilise le prix promotionnel | `src/engine/catalog.js`, `filterProducts`           | [Vérifié] |
| `ENG-CAT-04` | Dès le premier avis client, la note affichée est la moyenne des avis. Avant, c'est la note de départ                                                       | `src/engine/catalog.js`, `productRating`            | [Vérifié] |
| `ENG-CAT-05` | Stock de 0 : rupture. De 1 à 5 : stock faible. Au-delà : en stock                                                                                          | `src/engine/catalog.js`, `stockLevel`               | [Vérifié] |
| `API-CAT-01` | Le back-end filtre, trie et pagine. Une page contient 48 produits au maximum                                                                               | `src/backend/handlers/catalog.js`, `catalogRoutes`  | [Vérifié] |
| `API-CAT-02` | Un produit désactivé disparaît du catalogue. Seul un administrateur peut encore ouvrir sa fiche                                                            | `src/backend/handlers/catalog.js`, `visibleProduct` | [Vérifié] |
| `WEB-CAT-01` | Le catalogue s'affiche en français, avec les sélecteurs de la v1                                                                                           | `src/ui/views/catalog.js`, `catalogView`            | [Vérifié] |
| `WEB-CAT-02` | La recherche, les filtres, le tri et la pagination sont gardés tant que la page n'est pas rechargée                                                        | `src/ui/app.js`, `loadCatalog`                      | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-CAT-01 (ENG-CAT-03)
Étant donné le catalogue par défaut
Quand je cherche "wireless" et que je clique sur "Appliquer"
Alors la carte du produit 1 s'affiche
Et son prix est 79,99 € au lieu de 99,99 €, avec −20 %

# CA-CAT-02 (EF-CAT-01)
Étant donné le catalogue par défaut
Quand je filtre avec un prix minimum de 10 000 €
Alors « Aucun produit trouvé » s'affiche

# CA-CAT-03 (ENG-CAT-05)
Étant donné le catalogue par défaut
Alors le produit 13 (stock 5) est en « Stock faible »
Et le produit 12 (stock 7) est « En stock »
Et le produit 9 (stock 0) est en « Rupture de stock »
```

**Sélecteurs de test** : `search-input`, `search-submit`, `category-filter`, `filter-min`, `filter-max`, `filter-rating`, `filter-in-stock`, `sort-select`, `per-page-select`, `reset-filters`, `product-card-{id}`, `product-price-{id}`, `page-{id}`

### 5.2 Fiche produit

#### EF-PROD-01 : Consulter une fiche produit

**Besoin.** En tant que visiteur, je veux voir le détail d'un produit afin de décider de l'acheter.

**Accès.** Clic sur une carte, `#/products/<id>`.

**Préconditions.** Le produit existe et il est actif.

**Parcours nominal**

1. Le système affiche le nom, la référence, la TVA, le prix, le stock et les avis.
2. Si le prix est compris entre 100 € et 2 000 €, il affiche les échéanciers en 3 et 4 fois.
3. L'utilisateur choisit une quantité et ajoute le produit au panier.

**Parcours alternatifs et erreurs**

| Cas                          | Déclencheur                                                        | Comportement attendu | Message exact                                         | Code d'erreur       |
| ---------------------------- | ------------------------------------------------------------------ | -------------------- | ----------------------------------------------------- | ------------------- |
| Produit inconnu ou désactivé | Identifiant invalide                                               | État `error`         | « Ce produit n'existe pas ou n'est plus disponible. » | `PRODUCT_NOT_FOUND` |
| Stock insuffisant            | Quantité du panier et quantité ajoutée au-dessus du stock ou de 20 | Ajout refusé         | « Stock insuffisant pour {name}. »                    | —                   |

**Champs**

| Champ    | Obligatoire | Format et valeurs                  | Valeur par défaut | Contrôle  |
| -------- | ----------- | ---------------------------------- | ----------------- | --------- |
| Quantité | Oui         | De 1 à 20, dans la limite du stock | 1                 | À l'envoi |

**Règles de gestion**

| ID           | Règle                                                                                               | Source                                   | Preuve    |
| ------------ | --------------------------------------------------------------------------------------------------- | ---------------------------------------- | --------- |
| `WEB-PDP-01` | La fiche affiche les échéanciers, ajoute au panier et publie un avis                                | `src/ui/views/catalog.js`, `productView` | [Vérifié] |
| `WEB-PDP-03` | Un produit inconnu affiche l'erreur                                                                 | `src/ui/app.js`, `loadProduct`           | [Vérifié] |
| `RG-PROD-01` | Un produit en rupture n'a pas de bouton d'ajout au panier : l'alerte de retour en stock le remplace | `src/ui/views/catalog.js`, `productView` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PROD-01 (WEB-PDP-01)
Étant donné la fiche du produit 3 à 129,99 €
Quand elle s'affiche
Alors les échéanciers en 3 et en 4 fois sont visibles

# CA-PROD-02 (WEB-PDP-03)
Quand j'ouvre "#/products/999"
Alors « Ce produit n'existe pas ou n'est plus disponible. » s'affiche

# CA-PROD-03 (RG-PROD-01)
Étant donné le produit 3, dont le stock est de 3
Quand j'ajoute 3 unités, puis 1 unité
Alors « Stock insuffisant pour 4K Action Camera. » s'affiche
Et le panier contient toujours 3 articles
```

**Sélecteurs de test** : `detail-title`, `detail-qty`, `detail-add-cart`, `installments-simulator`, `installment-{id}`

#### EF-PROD-02 : Donner un avis

**Besoin.** En tant que client, je veux noter un produit afin de partager mon expérience.

**Accès.** Fiche produit, sous les avis.

**Préconditions.** Être connecté. Il n'est pas nécessaire d'avoir acheté le produit.

**Parcours nominal**

1. Le client choisit une note et écrit un commentaire.
2. L'avis s'affiche en tête de liste avec son identifiant, sa note et la date.

**Parcours alternatifs et erreurs**

| Cas           | Déclencheur               | Comportement attendu | Message exact                                       | Code d'erreur      |
| ------------- | ------------------------- | -------------------- | --------------------------------------------------- | ------------------ |
| Deuxième avis | Même client, même produit | Avis refusé          | « Vous avez déjà donné votre avis sur ce produit. » | `ALREADY_REVIEWED` |

**Champs**

| Champ       | Obligatoire | Format et valeurs     | Valeur par défaut | Contrôle               |
| ----------- | ----------- | --------------------- | ----------------- | ---------------------- |
| Note        | Oui         | De 1 à 5 étoiles      | 5                 | Liste                  |
| Commentaire | Oui         | De 3 à 500 caractères | Vide              | Navigateur et back-end |

**Règles de gestion**

| ID           | Règle                                     | Source                                             | Preuve    |
| ------------ | ----------------------------------------- | -------------------------------------------------- | --------- |
| `API-CAT-03` | Un client publie un seul avis par produit | `src/backend/handlers/catalog.js`, `catalogRoutes` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PROD-04 (API-CAT-03)
Étant donné standard_user connecté
Quand je publie un avis de 1 étoile sur le produit 1
Alors « Merci pour votre avis. » s'affiche
Et la note du produit passe à 1 avec 1 avis

# CA-PROD-05 (API-CAT-03)
Étant donné que j'ai déjà noté le produit 1
Quand je publie un second avis
Alors l'erreur ALREADY_REVIEWED est affichée

# CA-PROD-06 (EF-PROD-02)
Quand j'envoie un commentaire de 2 caractères à l'API
Alors la réponse est 400 VALIDATION_ERROR
```

**Sélecteurs de test** : `review-form`, `review-submit`, `review-{id}`

#### EF-PROD-03 : Être prévenu d'un retour en stock

**Besoin.** En tant que client, je veux être prévenu quand un produit revient en stock.

**Accès.** Fiche d'un produit en rupture.

**Préconditions.** Être connecté.

**Parcours nominal**

1. Le client coche l'accord de contact et clique sur « Me prévenir ».
2. La fiche indique que l'alerte est active.
3. Quand un administrateur remet du stock, l'alerte est marquée « notifiée ». Aucun e-mail n'est envoyé.

**Parcours alternatifs et erreurs**

| Cas                | Déclencheur       | Comportement attendu   | Message exact                                                   | Code d'erreur      |
| ------------------ | ----------------- | ---------------------- | --------------------------------------------------------------- | ------------------ |
| Visiteur           | Non connecté      | Lien vers la connexion | « Connectez-vous pour être prévenu(e) du retour en stock. »     | —                  |
| Alerte déjà active | Deuxième demande  | Refus                  | « Vous serez déjà prévenu(e) du retour en stock. »              | `ALERT_EXISTS`     |
| Produit en stock   | Demande par l'API | Refus                  | « Ce produit est en stock : ajoutez-le directement au panier. » | `PRODUCT_IN_STOCK` |

**Règles de gestion**

| ID           | Règle                                                       | Source                                             | Preuve    |
| ------------ | ----------------------------------------------------------- | -------------------------------------------------- | --------- |
| `API-CAT-04` | L'alerte exige un accord explicite et un produit en rupture | `src/backend/handlers/catalog.js`, `catalogRoutes` | [Vérifié] |
| `WEB-PDP-02` | Le formulaire d'alerte exige la case d'accord               | `src/ui/views/catalog.js`, `productView`           | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PROD-07 (API-CAT-04)
Étant donné standard_user sur le produit 9
Quand je coche l'accord et que je clique sur "Me prévenir"
Alors « Alerte enregistrée. » s'affiche

# CA-PROD-08 (API-CAT-04)
Quand je demande une alerte pour le produit 1 par l'API
Alors la réponse est 409 PRODUCT_IN_STOCK
```

**Sélecteurs de test** : `detail-stock-alert`

#### EF-PROD-04 : Retrouver les produits consultés récemment

**Besoin.** En tant que visiteur, je veux retrouver les produits que je viens de consulter.

**Accès.** Bas de la vue Boutique.

**Préconditions.** Avoir accepté la personnalisation.

**Parcours nominal**

1. À chaque fiche ouverte, le système mémorise le produit.
2. La boutique affiche les 4 derniers, du plus récent au plus ancien.

**Règles de gestion**

| ID            | Règle                                                                                      | Source                         | Preuve            |
| ------------- | ------------------------------------------------------------------------------------------ | ------------------------------ | ----------------- |
| `WEB-RGPD-02` | Rien n'est mémorisé sans l'accord « Personnalisation ». Retirer cet accord efface la liste | `src/ui/app.js`, `saveConsent` | [Vérifié]         |
| `RG-PROD-02`  | La liste contient 4 produits au maximum (`MAX_RECENT`)                                     | `src/ui/app.js`, `loadProduct` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-PROD-09 (WEB-RGPD-02)
Étant donné que j'ai tout accepté
Quand j'ouvre le produit 3, puis la boutique
Alors « Consultés récemment » contient le produit 3

# CA-PROD-10 (WEB-RGPD-02)
Étant donné cette liste
Quand je refuse tout dans "Gérer mes cookies"
Alors la liste disparaît
```

**Sélecteurs de test** : `recently-viewed`

#### EF-PROD-05 : Modifier ou supprimer son avis

**Besoin.** En tant que client, je veux corriger ou retirer mon avis.

**Accès.** Boutons sous mon avis, sur la fiche produit.

**Préconditions.** Client connecté, avis déjà publié sur ce produit.

**Parcours nominal**

1. Le client clique sur « Modifier mon avis », change la note ou le commentaire, puis enregistre.
2. Le système remplace l'avis. Sa date devient celle du jour.
3. Ou le client clique sur « Supprimer mon avis ». La suppression est immédiate, sans confirmation. Il peut ensuite publier un nouvel avis.

**Parcours alternatifs et erreurs**

| Cas                  | Déclencheur           | Comportement attendu        | Message exact                                | Code d'erreur      |
| -------------------- | --------------------- | --------------------------- | -------------------------------------------- | ------------------ |
| Commentaire invalide | Moins de 3 caractères | Avis inchangé, champ marqué | « Certains champs sont invalides. {fields} » | `VALIDATION_ERROR` |
| Aucun avis           | Par l'API             | Refus                       | « Vous n'avez pas d'avis sur ce produit. »   | `REVIEW_NOT_FOUND` |

**Champs**

| Champ       | Obligatoire | Format et valeurs     | Valeur par défaut  | Contrôle  |
| ----------- | ----------- | --------------------- | ------------------ | --------- |
| Note        | Oui         | De 1 à 5              | Note actuelle      | Liste     |
| Commentaire | Oui         | De 3 à 500 caractères | Commentaire actuel | À l'envoi |

**Règles de gestion**

| ID              | Règle                                                                                         | Source                                         | Preuve    |
| --------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------- |
| `API-REV-01`    | Un client modifie ou supprime seulement son propre avis. La moyenne du produit est recalculée | `src/backend/handlers/catalog.js`, `ownReview` | [Vérifié] |
| `WEB-REVIEW-01` | Les boutons s'affichent seulement sous mon avis. Le formulaire de publication reste affiché   | `src/ui/views/catalog.js`, `myReview`          | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PROD-11 (API-REV-01)
Étant donné mon avis de 1 étoile, seul avis du produit 18
Quand je le passe à 5 étoiles
Alors « Avis modifié. » s'affiche et la note de la fiche est 5

# CA-PROD-12 (WEB-REVIEW-01)
Étant donné l'avis d'un autre client
Quand j'ouvre la fiche
Alors aucun bouton ne permet de le modifier ou de le supprimer

# CA-PROD-13 (API-REV-01)
Étant donné mon avis supprimé
Quand j'en publie un nouveau
Alors il est accepté
```

**Sélecteurs de test** : `review-edit`, `review-delete`, `review-edit-form`, `review-edit-submit`, `review-edit-cancel`

### 5.3 Favoris

#### EF-FAV-01 : Gérer ses favoris

**Besoin.** En tant que client, je veux garder des produits de côté.

**Accès.** Bouton ♡, vue Favoris `#/wishlist`.

**Préconditions.** Être connecté.

**Parcours nominal**

1. Le client clique sur ♡. Un second clic retire le favori.
2. La vue Favoris liste les produits. « Déplacer vers le panier » ajoute une unité au panier et retire le favori.

**Parcours alternatifs et erreurs**

| Cas          | Déclencheur | Comportement attendu | Message exact                                    | Code d'erreur |
| ------------ | ----------- | -------------------- | ------------------------------------------------ | ------------- |
| Visiteur     | Clic sur ♡  | Refus                | « Connectez-vous pour enregistrer des favoris. » | —             |
| Aucun favori | Liste vide  | État vide            | « Aucun favori »                                 | —             |

**Règles de gestion**

| ID           | Règle                                                                                  | Source                                             | Preuve            |
| ------------ | -------------------------------------------------------------------------------------- | -------------------------------------------------- | ----------------- |
| `WEB-CAT-04` | Les favoris exigent un compte                                                          | `src/ui/app.js`, `toggleWish`                      | [Vérifié]         |
| `API-CAT-05` | Le même appel ajoute ou retire un favori                                               | `src/backend/handlers/catalog.js`, `catalogRoutes` | [Vérifié]         |
| `RG-FAV-01`  | Un favori désactivé par un administrateur n'est plus affiché, mais il reste enregistré | `src/backend/handlers/catalog.js`, `catalogRoutes` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-FAV-01 (API-CAT-05)
Étant donné standard_user connecté
Quand je clique sur ♡ du produit 3
Alors « Ajouté aux favoris. » s'affiche
Et le produit est dans la vue Favoris

# CA-FAV-02 (WEB-CAT-04)
Étant donné un visiteur
Quand il clique sur ♡
Alors « Connectez-vous pour enregistrer des favoris. » s'affiche
```

**Sélecteurs de test** : `product-add-wishlist-{id}`, `wishlist-move-{id}`

### 5.4 Comparateur

#### EF-COMP-01 : Comparer des produits

**Besoin.** En tant que visiteur, je veux comparer des produits afin de choisir.

**Accès.** Bouton « Comparer », vue `#/compare`.

**Préconditions.** Aucune.

**Parcours nominal**

1. L'utilisateur sélectionne de 1 à 3 produits.
2. Le tableau affiche prix, catégorie, note, disponibilité, poids et TVA.

**Parcours alternatifs et erreurs**

| Cas               | Déclencheur      | Comportement attendu | Message exact                                   | Code d'erreur |
| ----------------- | ---------------- | -------------------- | ----------------------------------------------- | ------------- |
| Quatrième produit | Sélection pleine | Refus                | « Vous pouvez comparer 3 produits au maximum. » | —             |
| Aucun produit     | Sélection vide   | État vide            | « Aucun produit à comparer »                    | —             |

**Règles de gestion**

| ID           | Règle                                                                   | Source                           | Preuve            |
| ------------ | ----------------------------------------------------------------------- | -------------------------------- | ----------------- |
| `WEB-CAT-03` | Le comparateur contient 3 produits au maximum                           | `src/ui/app.js`, `toggleCompare` | [Vérifié]         |
| `RG-COMP-01` | La sélection n'est pas enregistrée : un rechargement de la page la vide | `src/ui/app.js`, `App`           | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-COMP-01 (WEB-CAT-03)
Étant donné 3 produits sélectionnés
Quand j'en ajoute un quatrième
Alors « Vous pouvez comparer 3 produits au maximum. » s'affiche

# CA-COMP-02 (EF-COMP-01)
Étant donné 2 produits sélectionnés
Quand j'ouvre le comparateur
Alors le tableau a 2 colonnes de produits
```

**Sélecteurs de test** : `product-compare-{id}`, `compare-table`, `compare-remove-{id}`

### 5.5 Panier

#### EF-PANIER-01 : Gérer son panier

**Besoin.** En tant que visiteur, je veux ajuster mon panier avant de commander.

**Accès.** Menu « Panier », `#/cart`.

**Préconditions.** Aucune.

**Parcours nominal**

1. L'utilisateur modifie une quantité ou retire un produit. La quantité 0 retire le produit.
2. Le système recalcule le total.

**Parcours alternatifs et erreurs**

| Cas               | Déclencheur                           | Comportement attendu                 | Message exact                                                            | Code d'erreur         |
| ----------------- | ------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------ | --------------------- |
| Quantité invalide | Décimale, négative ou au-dessus de 20 | Quantité inchangée                   | « Saisissez une quantité entière entre 0 et 20. »                        | —                     |
| Stock insuffisant | Quantité au-dessus du stock           | Total indisponible, commande bloquée | « Stock insuffisant ({available} disponible(s)). Réduisez la quantité. » | `OUT_OF_STOCK`        |
| Produit désactivé | Retrait par un administrateur         | Total indisponible                   | « Un produit n'est plus disponible. Retirez-le du panier. »              | `PRODUCT_UNAVAILABLE` |
| Panier vide       | Aucun produit                         | État vide                            | « Votre panier est vide »                                                | —                     |

**Champs**

| Champ    | Obligatoire | Format et valeurs | Valeur par défaut | Contrôle      |
| -------- | ----------- | ----------------- | ----------------- | ------------- |
| Quantité | Oui         | Entier de 0 à 20  | 1                 | Au changement |

**Règles de gestion**

| ID             | Règle                                                                                                                                  | Source                                 | Preuve    |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | --------- |
| `ENG-QUOTE-01` | Un total n'est calculé que pour 1 à 50 lignes, sans doublon, avec 1 à 20 unités par produit, des produits actifs et un stock suffisant | `src/engine/quote.js`, `validateLines` | [Vérifié] |
| `WEB-CART-02`  | Changer la quantité, le code promo, la livraison ou le pays recalcule le total                                                         | `src/ui/app.js`, `onChange`            | [Vérifié] |
| `WEB-CART-03`  | Le panier est gardé 30 jours dans le navigateur, sans les prix                                                                         | `src/ui/app.js`, `restoreCart`         | [Vérifié] |
| `WEB-CART-04`  | Des données locales anciennes ou abîmées sont ignorées sans bloquer l'application                                                      | `src/ui/state.js`, `Persisted`         | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PANIER-01 (WEB-CART-02)
Étant donné 1 produit 18 dans le panier
Quand je passe la quantité à 2
Alors le total des articles est 65,80 €

# CA-PANIER-02 (ENG-QUOTE-01)
Étant donné le produit 3 dans le panier, avec un stock de 3
Quand je saisis 4
Alors l'erreur OUT_OF_STOCK s'affiche
Et « Passer la commande » est désactivé

# CA-PANIER-03 (WEB-CART-03)
Étant donné un panier enregistré le 1er octobre 2026
Quand je reviens le 31 octobre (30 jours)
Alors il est restauré
Et le 1er novembre (31 jours), il est vide
```

**Sélecteurs de test** : `cart-badge`, `cart-item-{id}`, `cart-qty-{id}`, `cart-remove-{id}`, `checkout-link`

#### EF-PANIER-02 : Utiliser un code promo

**Besoin.** En tant que visiteur, je veux appliquer un code promo afin de payer moins.

**Accès.** Vue Panier.

**Préconditions.** Panier non vide.

**Parcours nominal**

1. L'utilisateur saisit un code, en majuscules ou en minuscules.
2. Le système affiche la remise et garde le code jusqu'à la commande.

**Parcours alternatifs et erreurs**

| Cas                 | Déclencheur             | Comportement attendu | Message exact                                   | Code d'erreur            |
| ------------------- | ----------------------- | -------------------- | ----------------------------------------------- | ------------------------ |
| Code inconnu        | Code absent de la liste | Code refusé          | « Code promo inconnu. Vérifiez l'orthographe. » | `UNKNOWN_COUPON`         |
| Code expiré         | `OLD5`                  | Code refusé          | « Ce code promo a expiré. »                     | `COUPON_EXPIRED`         |
| Minimum non atteint | `SAVE20` sous 100 €     | Code refusé          | « Ce code nécessite {minimum} d'achats. »       | `COUPON_MINIMUM_NOT_MET` |

**Champs**

| Champ      | Obligatoire | Format et valeurs | Valeur par défaut | Contrôle                  |
| ---------- | ----------- | ----------------- | ----------------- | ------------------------- |
| Code promo | Non         | Texte             | Vide              | Au clic sur « Appliquer » |

**Règles de gestion**

| ID            | Règle                                                                                                | Source                                    | Preuve    |
| ------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------- | --------- |
| `ENG-DISC-01` | Un code reste valable jusqu'à 23:59:59, heure de Paris, le jour de son expiration                    | `src/engine/coupons.js`, `validateCoupon` | [Vérifié] |
| `ENG-DISC-02` | Le minimum d'achat se mesure après les promotions et hors livraison                                  | `src/engine/coupons.js`, `validateCoupon` | [Vérifié] |
| `ENG-DISC-03` | `WELCOME10` retire 10 % des articles. Un seul code par commande                                      | `src/engine/quote.js`, `computeQuote`     | [Vérifié] |
| `ENG-DISC-04` | `SAVE20` retire 20 €, sans dépasser le montant des articles                                          | `src/engine/quote.js`, `computeQuote`     | [Vérifié] |
| `ENG-DISC-05` | `FREESHIP` offre la livraison dans la limite du tarif standard : en express, la différence reste due | `src/engine/quote.js`, `computeQuote`     | [Vérifié] |
| `ENG-DISC-06` | Les remises sont réparties entre les lignes en proportion de leur montant                            | `src/engine/quote.js`, `computeQuote`     | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PANIER-04 (ENG-DISC-03)
Étant donné 2 produits 17 et 1 produit 1 (129,79 €)
Quand j'applique "welcome10"
Alors la remise est 12,98 € et le total 116,81 €

# CA-PANIER-05 (ENG-DISC-02)
Étant donné 2 produits 11 (99,98 €)
Quand j'applique "SAVE20"
Alors l'erreur COUPON_MINIMUM_NOT_MET s'affiche et le total ne change pas

# CA-PANIER-06 (ENG-DISC-05)
Étant donné 1 produit 18 livré en express en France (12,90 €)
Quand j'applique "FREESHIP"
Alors la livraison coûte 8,00 € et le total 40,90 €
```

**Sélecteurs de test** : `coupon-input`, `coupon-apply`, `coupon-remove`, `summary-{id}`

#### EF-PANIER-03 : Estimer la livraison et le total

**Besoin.** En tant que visiteur, je veux connaître le prix final et la date de livraison avant de commander.

**Accès.** Vue Panier et étapes de commande.

**Préconditions.** Panier non vide.

**Parcours nominal**

1. L'utilisateur choisit un mode et un pays de livraison.
2. Le système affiche les articles, les remises, la livraison, le total TTC, le total HT, la TVA par taux, les points à gagner et la période de livraison.

**Parcours alternatifs et erreurs**

| Cas               | Déclencheur                      | Comportement attendu | Message exact                                                                       | Code d'erreur            |
| ----------------- | -------------------------------- | -------------------- | ----------------------------------------------------------------------------------- | ------------------------ |
| Mode indisponible | Retrait hors de France et Monaco | Total indisponible   | « Ce mode de livraison n'est pas disponible pour ce pays. Choisissez-en un autre. » | `SHIPPING_NOT_AVAILABLE` |

**Champs**

| Champ             | Obligatoire | Format et valeurs          | Valeur par défaut | Contrôle |
| ----------------- | ----------- | -------------------------- | ----------------- | -------- |
| Livraison         | Oui         | Standard, express, retrait | Standard          | Liste    |
| Pays de livraison | Oui         | 11 pays dans l'interface   | France            | Liste    |

**Règles de gestion**

| ID             | Règle                                                                                                                                               | Source                                       | Preuve    |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | --------- |
| `ENG-SHIP-01`  | Le tarif dépend du mode, de la zone (France, UE, Monde) et du poids. Le premier kilogramme est inclus, chaque kilogramme entamé ensuite est facturé | `src/engine/shipping.js`, `shippingCost`     | [Vérifié] |
| `ENG-SHIP-02`  | La livraison standard est offerte en France dès 50 € d'articles après remises                                                                       | `src/engine/quote.js`, `computeQuote`        | [Vérifié] |
| `ENG-SHIP-03`  | La période de livraison se compte en jours ouvrés à partir de la date de commande                                                                   | `src/engine/shipping.js`, `deliveryWindow`   | [Vérifié] |
| `ENG-SHIP-04`  | Les week-ends et les 11 jours fériés français ne sont pas des jours ouvrés                                                                          | `src/engine/time.js`, `frenchPublicHolidays` | [Vérifié] |
| `ENG-VAT-01`   | Les prix sont TTC. La TVA est de 5,5 % pour les livres et de 20 % pour le reste                                                                     | `src/engine/rules.js`, `vatBpFor`            | [Vérifié] |
| `ENG-VAT-02`   | Pour chaque taux, HT + TVA = TTC exactement                                                                                                         | `src/engine/quote.js`, `vatBreakdown`        | [Vérifié] |
| `ENG-VAT-03`   | La TVA de la livraison est répartie selon les taux des articles                                                                                     | `src/engine/quote.js`, `computeQuote`        | [Vérifié] |
| `ENG-MONEY-01` | Tous les montants sont calculés en centimes entiers. Un demi-centime est arrondi au centime supérieur                                               | `src/engine/money.js`, `divideHalfUp`        | [Vérifié] |
| `ENG-MONEY-02` | Dans une répartition, les centimes restants vont à la ligne la plus chère : la somme est toujours exacte                                            | `src/engine/money.js`, `allocateProRata`     | [Vérifié] |
| `ENG-TIME-01`  | Toutes les dates métier sont en heure de Paris                                                                                                      | `src/engine/time.js`, `parisDate`            | [Vérifié] |
| `API-CHK-01`   | Le back-end calcule le total à partir des produits et des quantités : il n'accepte aucun prix                                                       | `src/backend/services.js`, `quoteFor`        | [Vérifié] |
| `WEB-CART-01`  | L'interface affiche seulement des montants calculés par le back-end                                                                                 | `src/ui/views/checkout.js`, `cartView`       | [Vérifié] |
| `WEB-CART-05`  | Un panier modifié dans un onglet est mis à jour dans les autres                                                                                     | `src/ui/app.js`, `storageChanged`            | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PANIER-07 (ENG-VAT-02)
Étant donné 2 produits 17 et 1 produit 1, en livraison standard en France
Alors le total TTC est 129,79 €, le total HT 113,86 €
Et la TVA est 13,33 € à 20 % et 2,60 € à 5,5 %

# CA-PANIER-08 (ENG-SHIP-02)
Étant donné 1 produit 11 à 49,99 €
Alors la livraison standard en France coûte 4,90 €
Et avec 1 produit 2 à 59,99 €, elle est offerte

# CA-PANIER-09 (ENG-SHIP-01)
Étant donné 1 produit 13 de 15 kg livré en Belgique en standard
Alors la livraison coûte 37,90 € et le total 237,89 €

# CA-PANIER-10 (EF-PANIER-03)
Étant donné le retrait en magasin
Quand je choisis l'Allemagne
Alors l'erreur SHIPPING_NOT_AVAILABLE s'affiche
```

**Sélecteurs de test** : `shipping-method`, `shipping-country`, `delivery-estimate`, `summary-{id}`, `vat-{id}`, `cart-total`

### 5.6 Commande

#### EF-CMD-01 : Passer une commande

**Besoin.** En tant que client, je veux commander en suivant des étapes claires.

**Accès.** « Passer la commande », `#/checkout`.

**Préconditions.** Être connecté, avec un panier non vide. Un visiteur est envoyé à la connexion, puis revient à la commande.

**Parcours nominal**

1. **Adresse** : préremplie avec le profil.
2. **Livraison et avantages** : mode, pays, points de fidélité.
3. **Paiement** : moyen de paiement et échéancier.
4. **Vérification** : récapitulatif, puis « Commander avec obligation de paiement ».
5. Le système crée la commande, vide le panier, le code promo et les points choisis, puis affiche la confirmation avec le numéro, la période de livraison et les points à venir.

**Parcours alternatifs et erreurs**

| Cas                        | Déclencheur                                      | Comportement attendu                                   | Message exact                                                               | Code d'erreur   |
| -------------------------- | ------------------------------------------------ | ------------------------------------------------------ | --------------------------------------------------------------------------- | --------------- |
| Champ manquant ou invalide | Étape Adresse                                    | Étape bloquée                                          | « Complétez tous les champs obligatoires. {fields} »                        | —               |
| Devis expiré               | Plus de 15 minutes entre le devis et la commande | Aucune commande. Un nouveau devis s'affiche, à valider | « Le devis a expiré (15 minutes). Vérifiez votre panier puis recommencez. » | `QUOTE_EXPIRED` |
| Prix modifié               | Total différent du devis affiché                 | Aucune commande. Le nouveau total s'affiche, à valider | « Les prix ont changé (nouveau total : {total}). Vérifiez votre panier. »   | `PRICE_CHANGED` |
| Total absent               | Le devis n'avait pas pu être calculé             | Aucune commande. Le total s'affiche, à valider         | « Le total a été recalculé. Vérifiez-le, puis validez la commande. »        | —               |
| Double clic                | Deux envois de la même commande                  | Une seule commande, confirmation affichée              | « Commande {id} confirmée. »                                                | —               |
| Panier vide                | Accès direct                                     | État vide                                              | « Votre panier est vide »                                                   | —               |

**Champs**

| Champ             | Obligatoire | Format et valeurs                              | Valeur par défaut    | Contrôle                                   |
| ----------------- | ----------- | ---------------------------------------------- | -------------------- | ------------------------------------------ |
| Prénom, nom       | Oui         | De 1 à 60 caractères                           | Profil               | À l'étape, puis à la commande              |
| Adresse           | Oui         | De 3 à 120 caractères                          | Profil               | Présence à l'étape, longueur à la commande |
| Ville             | Oui         | De 1 à 60 caractères                           | Profil               | À l'étape, puis à la commande              |
| Code postal       | Oui         | De 3 à 12 lettres, chiffres, espaces ou tirets | Profil               | À l'étape                                  |
| Pays              | Oui         | 11 pays                                        | Profil, sinon France | Liste                                      |
| Points à utiliser | Non         | Multiple de 100                                | 0                    | À l'étape 2                                |

**Règles de gestion**

| ID           | Règle                                                                                                                                | Source                                               | Preuve    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | --------- |
| `WEB-CHK-01` | La commande a 4 étapes. « Retour » revient à la précédente sans perdre la saisie déjà validée                                        | `src/ui/app.js`, `checkoutStep`                      | [Vérifié] |
| `WEB-CHK-02` | Une adresse incomplète ou une carte refusée bloque la commande avec un message                                                       | `src/ui/app.js`, `checkoutStep`                      | [Vérifié] |
| `WEB-CHK-03` | Une commande sans article affiche l'état vide. Un devis expiré affiche son message                                                   | `src/ui/views/checkout.js`, `checkoutView`           | [Vérifié] |
| `WEB-CHK-04` | L'interface commande avec le devis affiché. S'il n'est plus valable, elle affiche le nouveau total et attend une nouvelle validation | `src/ui/app.js`, `placeOrder`                        | [Vérifié] |
| `WEB-CHK-05` | Envoyer deux fois la commande crée une seule commande                                                                                | `src/ui/app.js`, `refreshQuote`                      | [Vérifié] |
| `WEB-CHK-06` | Un double clic avance d'une seule étape. Il ne valide pas un écran que le client n'a pas vu                                          | `src/ui/app.js`, `guardDoubleClick`                  | [Vérifié] |
| `API-CHK-03` | Un devis dure 15 minutes et sert une fois. Rejouer une commande avec la même clé renvoie la commande déjà créée                      | `src/backend/handlers/checkout.js`, `checkoutRoutes` | [Vérifié] |
| `API-CHK-04` | Le back-end recalcule le total à la commande et refuse si le montant a changé                                                        | `src/backend/handlers/checkout.js`, `checkoutRoutes` | [Vérifié] |
| `RG-CMD-01`  | La commande réserve aussitôt le stock et consomme les points choisis                                                                 | `src/backend/services.js`, `createOrder`             | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-CMD-01 (WEB-CHK-01)
Étant donné standard_user avec 1 produit 18 dans le panier
Quand je valide les 4 étapes avec la carte 4242 4242 4242 4242
Alors « Commande confirmée » s'affiche avec un numéro
Et le panier est vide

# CA-CMD-02 (WEB-CHK-02)
Étant donné l'étape Adresse
Quand le code postal contient 2 caractères
Alors l'étape reste affichée et le message indique le format du code postal
Et le champ est marqué et reçoit le focus

# CA-CMD-03 (API-CHK-03)
Étant donné un devis créé à 10:00:00
Quand je commande à 10:15:00
Alors la réponse est 409 QUOTE_EXPIRED

# CA-CMD-04 (API-CHK-04)
Étant donné un devis de 37,80 €
Quand le prix du produit change, puis que je commande avec ce devis
Alors la réponse est 409 PRICE_CHANGED

# CA-CMD-07 (WEB-CHK-04)
Étant donné un total de 37,80 € affiché à l'étape Vérification
Quand le prix passe à 99,90 € et que je clique sur « Commander »
Alors le message des prix modifiés et le total 99,90 € s'affichent
Et aucune commande n'est créée avant un nouveau clic

# CA-CMD-08 (WEB-CHK-05)
Étant donné l'étape Vérification
Quand je double-clique sur « Commander »
Alors une seule commande est créée

# CA-CMD-09 (WEB-CHK-01)
Étant donné une adresse en Allemagne à l'étape 1
Quand j'arrive à l'étape Livraison
Alors le pays affiché est « Allemagne »
```

# CA-CMD-10 (WEB-CHK-06)

Étant donné l'étape Paiement remplie
Quand je double-clique sur « Continuer »
Alors l'étape Vérification s'affiche
Et aucune commande n'est créée

**Sélecteurs de test** : `checkout-step-{id}`, `checkout-address`, `checkout-field-{id}`, `checkout-next`, `checkout-back`, `loyalty-redeem`, `place-order`, `order-confirmation`, `order-number`

### 5.7 Paiement

#### EF-PAIE-01 : Payer sa commande

**Besoin.** En tant que client, je veux payer par carte ou à la livraison.

**Accès.** Étape 3 de la commande.

**Préconditions.** Étapes 1 et 2 validées.

**Parcours nominal**

1. Le client choisit « Carte de test » ou « Paiement à la livraison ».
2. Le paiement est simulé au moment de la commande, pas à l'étape 3.

**Parcours alternatifs et erreurs**

| Cas                        | Déclencheur         | Comportement attendu | Message exact                                                                   | Code d'erreur            |
| -------------------------- | ------------------- | -------------------- | ------------------------------------------------------------------------------- | ------------------------ |
| Carte refusée              | 4000 0000 0000 0002 | Aucune commande      | « Paiement refusé par la banque (fictive). Essayez une autre carte. »           | `CARD_DECLINED`          |
| Carte expirée              | 4000 0000 0000 0069 | Aucune commande      | « Carte expirée. Utilisez une autre carte de test. »                            | `CARD_EXPIRED`           |
| Panne du prestataire       | 4000 0000 0000 0119 | Aucune commande      | « Erreur technique du prestataire de paiement. Réessayez dans un instant. »     | `PAYMENT_PROVIDER_ERROR` |
| Autre numéro ou champ vide | Toute autre carte   | Aucune commande      | « Numéro refusé. Utilisez une carte de test documentée (4242 4242 4242 4242). » | `INVALID_CARD`           |

**Champs**

| Champ                   | Obligatoire | Format et valeurs                                    | Valeur par défaut | Contrôle      |
| ----------------------- | ----------- | ---------------------------------------------------- | ----------------- | ------------- |
| Moyen de paiement       | Oui         | Carte, livraison                                     | Carte             | Liste         |
| Numéro de carte de test | Si carte    | 23 caractères au maximum, espaces et tirets acceptés | Vide              | À la commande |

**Règles de gestion**

| ID           | Règle                                                                           | Source                          | Preuve    |
| ------------ | ------------------------------------------------------------------------------- | ------------------------------- | --------- |
| `API-CHK-05` | Seules les 4 cartes de test existent. Seuls les 4 derniers chiffres sont gardés | `src/backend/payment.js`, `pay` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PAIE-01 (API-CHK-05)
Quand je paie avec 4242 4242 4242 4242
Alors la commande est créée

# CA-PAIE-02 (API-CHK-05)
Quand je paie avec 4000 0000 0000 0002
Alors « Paiement refusé par la banque (fictive). Essayez une autre carte. » s'affiche
Et aucune commande n'est créée
Et le stock ne change pas

# CA-PAIE-03 (EF-PAIE-01)
Quand je choisis le paiement à la livraison
Alors la commande est créée sans numéro de carte
```

**Sélecteurs de test** : `payment-method`, `payment-card`

#### EF-PAIE-02 : Payer en 3 ou 4 fois

**Besoin.** En tant que client, je veux étaler mon paiement sans frais.

**Accès.** Étape 3 de la commande. Simulation sur la fiche produit.

**Préconditions.** Total de 100 € à 2 000 €, paiement par carte.

**Parcours nominal**

1. Le client choisit 3 ou 4 fois.
2. La confirmation et le détail de la commande affichent les échéances.

**Parcours alternatifs et erreurs**

| Cas                  | Déclencheur                               | Comportement attendu | Message exact                                                                              | Code d'erreur                |
| -------------------- | ----------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------ | ---------------------------- |
| Montant hors limites | Moins de 100 € ou plus de 2 000 €         | Choix masqué         | « Paiement en 3 ou 4 fois disponible de 100 € à 2 000 €. »                                 | —                            |
| Pas de carte         | Paiement à la livraison en plusieurs fois | Commande refusée     | « Paiement en plusieurs fois indisponible : carte requise, total entre 100 € et 2 000 €. » | `INSTALLMENTS_NOT_AVAILABLE` |

**Règles de gestion**

| ID            | Règle                                                                                   | Source                                               | Preuve    |
| ------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------- | --------- |
| `ENG-INST-01` | 3 ou 4 échéances sans frais, de 100 € à 2 000 € inclus, par carte                       | `src/engine/installments.js`, `simulateInstallments` | [Vérifié] |
| `ENG-INST-02` | Les échéances sont égales. Les centimes restants vont sur la première                   | `src/engine/installments.js`, `simulateInstallments` | [Vérifié] |
| `ENG-INST-03` | Les échéances tombent le même jour chaque mois, ou le dernier jour des mois plus courts | `src/engine/installments.js`, `simulateInstallments` | [Vérifié] |
| `ENG-TIME-02` | Ajouter un mois au 31 janvier donne le 28 ou le 29 février                              | `src/engine/time.js`, `addMonthsClamped`             | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PAIE-04 (ENG-INST-02)
Étant donné le produit 13 à 199,99 € payé en 3 fois
Alors la première échéance est 66,67 € et les deux autres 66,66 €

# CA-PAIE-05 (ENG-INST-03)
Étant donné une commande de 100,01 € payée en 3 fois le 31 janvier 2026
Alors les échéances sont 33,35 € le 31 janvier, 33,33 € le 28 février et 33,33 € le 31 mars

# CA-PAIE-06 (ENG-INST-01)
Étant donné un total de 99,99 €
Alors le paiement en plusieurs fois n'est pas proposé
```

**Sélecteurs de test** : `installments-choice`, `installments-simulator`, `installment-{id}`

### 5.8 Suivi des commandes

#### EF-SUIVI-01 : Consulter ses commandes et ses factures

**Besoin.** En tant que client, je veux retrouver mes commandes et mes factures.

**Accès.** Menu « Mes commandes », `#/orders`, `#/orders/<id>`, `#/invoice/<id>`.

**Préconditions.** Être connecté.

**Parcours nominal**

1. La liste affiche les commandes, de la plus récente à la plus ancienne.
2. Le détail affiche les articles, l'adresse, la livraison, l'échéancier et les totaux.
3. La facture peut être imprimée.

**Parcours alternatifs et erreurs**

| Cas                        | Déclencheur        | Comportement attendu      | Message exact             | Code d'erreur     |
| -------------------------- | ------------------ | ------------------------- | ------------------------- | ----------------- |
| Commande d'un autre client | Identifiant deviné | Traitée comme inexistante | « Commande introuvable. » | `ORDER_NOT_FOUND` |
| Aucune commande            | Nouveau client     | État vide                 | « Aucune commande »       | —                 |

**Règles de gestion**

| ID           | Règle                                                                                       | Source                                         | Preuve    |
| ------------ | ------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------- |
| `API-ORD-01` | Un client ne voit que ses commandes. Un administrateur peut ouvrir toutes les commandes     | `src/backend/handlers/orders.js`, `ownedOrder` | [Vérifié] |
| `ENG-ORD-02` | Les factures sont numérotées par année, sans trou : `FA-2026-000001`, puis `FA-2026-000002` | `src/engine/orders.js`, `nextInvoiceNumber`    | [Vérifié] |
| `WEB-ORD-01` | La vue propose l'annulation, la simulation et la demande de retour                          | `src/ui/views/orders.js`, `ordersView`         | [Vérifié] |
| `WEB-ORD-02` | Sans commande, l'état vide s'affiche                                                        | `src/ui/views/orders.js`, `ordersView`         | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-SUIVI-01 (EF-SUIVI-01)
Étant donné le scénario "order-history" et standard_user connecté
Quand j'ouvre "Mes commandes"
Alors 6 commandes s'affichent, la première étant ORD-HIST-0006

# CA-SUIVI-02 (API-ORD-01)
Étant donné une commande de standard_user
Quand premium_user ouvre son adresse
Alors « Commande introuvable. » s'affiche
```

**Sélecteurs de test** : `order-{id}`, `order-number`, `order-status-{id}`, `order-invoice-{id}`, `invoice`, `invoice-print`

#### EF-SUIVI-02 : Annuler une commande

**Besoin.** En tant que client, je veux annuler une commande qui n'est pas encore partie.

**Accès.** Bouton « Annuler » de la liste des commandes.

**Préconditions.** Commande « En préparation ».

**Parcours nominal**

1. Le client clique sur « Annuler ». L'annulation est immédiate, sans confirmation.
2. Le stock et les points utilisés sont restitués. La facture et son numéro restent.

**Parcours alternatifs et erreurs**

| Cas                    | Déclencheur | Comportement attendu | Message exact                                   | Code d'erreur        |
| ---------------------- | ----------- | -------------------- | ----------------------------------------------- | -------------------- |
| Commande déjà expédiée | Par l'API   | Refus                | « Ce changement de statut n'est pas autorisé. » | `INVALID_TRANSITION` |

**Règles de gestion**

| ID           | Règle                                                | Source                                     | Preuve    |
| ------------ | ---------------------------------------------------- | ------------------------------------------ | --------- |
| `ENG-ORD-01` | Seules les transitions de la section 6 sont permises | `src/engine/orders.js`, `assertTransition` | [Vérifié] |
| `API-CHK-02` | Annuler restitue les points de fidélité utilisés     | `src/backend/services.js`, `changeStatus`  | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-SUIVI-03 (ENG-ORD-01)
Étant donné la commande ORD-HIST-0006 "En préparation"
Quand je clique sur "Annuler"
Alors « Commande ORD-HIST-0006 annulée. » s'affiche
Et le stock du produit 16 augmente de 2

# CA-SUIVI-04 (ENG-ORD-01)
Étant donné la commande ORD-HIST-0005 "Expédiée"
Quand je l'annule par l'API
Alors la réponse est 409 INVALID_TRANSITION
```

**Sélecteurs de test** : `order-cancel-{id}`

#### EF-SUIVI-03 : Retourner des articles

**Besoin.** En tant que client, je veux renvoyer des articles et connaître mon remboursement.

**Accès.** Détail d'une commande livrée.

**Préconditions.** Commande « Livrée ».

**Parcours nominal**

1. Le client saisit les quantités à renvoyer et, s'il le souhaite, un motif de 500 caractères au maximum.
2. « Calculer le remboursement » affiche le montant, la part de livraison, les points retirés et la date limite.
3. « Demander le retour » passe la commande à « Retour demandé ». Un administrateur la passe ensuite à « Remboursée ».

**Parcours alternatifs et erreurs**

| Cas           | Déclencheur      | Comportement attendu | Message exact                                                                    | Code d'erreur          |
| ------------- | ---------------- | -------------------- | -------------------------------------------------------------------------------- | ---------------------- |
| Délai dépassé | Plus de 14 jours | Refus                | « Le délai de rétractation de 14 jours est dépassé (date limite : {deadline}). » | `RETURN_NOT_ALLOWED`   |
| Aucun article | Quantités à 0    | Refus                | « Sélectionnez au moins un article et une quantité valide. »                     | `RETURN_INVALID_LINES` |

**Champs**

| Champ               | Obligatoire | Format et valeurs          | Valeur par défaut | Contrôle  |
| ------------------- | ----------- | -------------------------- | ----------------- | --------- |
| Quantité à renvoyer | Oui         | De 0 à la quantité achetée | 0                 | À l'envoi |
| Motif               | Non         | 500 caractères au maximum  | Vide              | À l'envoi |

**Règles de gestion**

| ID            | Règle                                                                                    | Source                                    | Preuve            |
| ------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------- | ----------------- |
| `ENG-RET-01`  | Le retour est accepté jusqu'au 14e jour après la livraison inclus                        | `src/engine/returns.js`, `quoteReturn`    | [Vérifié]         |
| `ENG-RET-02`  | Le remboursement correspond au montant réellement payé pour les articles, remise déduite | `src/engine/returns.js`, `quoteReturn`    | [Vérifié]         |
| `ENG-RET-03`  | La livraison n'est remboursée que pour un retour total, dans la limite du tarif standard | `src/engine/returns.js`, `quoteReturn`    | [Vérifié]         |
| `ENG-RET-04`  | Les points gagnés sont retirés en proportion du remboursement                            | `src/engine/returns.js`, `quoteReturn`    | [Vérifié]         |
| `API-ORD-02`  | Un remboursement exige une demande de retour                                             | `src/backend/services.js`, `changeStatus` | [Vérifié]         |
| `RG-SUIVI-01` | Une commande n'accepte qu'une seule demande de retour, même partielle                    | `src/engine/orders.js`, `TRANSITIONS`     | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-SUIVI-05 (ENG-RET-02)
Étant donné ORD-HIST-0003, livrée il y a 13 jours
Quand je renvoie 1 des 2 produits 17
Alors le remboursement estimé est 24,90 €, dont 0,00 € de livraison
Et 25 points seront retirés

# CA-SUIVI-06 (ENG-RET-01)
Étant donné ORD-HIST-0002, livrée il y a 15 jours
Quand je demande un retour
Alors « Cette commande ne peut plus être retournée. » s'affiche

# CA-SUIVI-07 (ENG-RET-01)
Étant donné une commande livrée le 1er octobre 2026
Alors le retour est accepté le 15 octobre et refusé le 16 octobre
```

**Sélecteurs de test** : `return-form`, `return-qty-{id}`, `return-quote`, `return-result`, `return-submit`

#### EF-SUIVI-04 : Commander à nouveau

**Besoin.** En tant que client, je veux racheter les articles d'une ancienne commande.

**Accès.** Bouton « Commander à nouveau » du détail d'une commande.

**Préconditions.** Client connecté. Tous les statuts de commande conviennent.

**Parcours nominal**

1. Le client clique sur « Commander à nouveau ».
2. Le système ajoute les articles au panier en cours, sans le vider, puis ouvre le panier.
3. Le panier affiche les prix du jour, pas ceux de l'ancienne commande.

**Parcours alternatifs et erreurs**

| Cas                      | Déclencheur                        | Comportement attendu                   | Message exact                                                                        | Code d'erreur |
| ------------------------ | ---------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------ | ------------- |
| Article indisponible     | Épuisé, retiré ou déjà à 20 unités | Les autres articles sont ajoutés       | « Non ajouté : {names} (stock insuffisant, produit retiré ou limite de 20 unités). » | —             |
| Stock partiel            | Stock inférieur à la quantité      | Quantité réduite au stock              | « Quantité réduite : {names}. »                                                      | —             |
| Aucun article disponible | Tous indisponibles                 | Panier inchangé, la page ne change pas | « Non ajouté : {names} (stock insuffisant, produit retiré ou limite de 20 unités). » | —             |

**Règles de gestion**

| ID               | Règle                                                                                      | Source                     | Preuve    |
| ---------------- | ------------------------------------------------------------------------------------------ | -------------------------- | --------- |
| `WEB-REORDER-01` | Les articles s'ajoutent au panier en cours, au prix du jour                                | `src/ui/app.js`, `reorder` | [Vérifié] |
| `WEB-REORDER-02` | La quantité ne dépasse ni le stock ni 20 unités. Chaque article écarté ou réduit est nommé | `src/ui/app.js`, `reorder` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-SUIVI-08 (WEB-REORDER-01)
Étant donné la commande ORD-HIST-0003 du scénario order-history
Quand je clique sur « Commander à nouveau »
Alors le panier contient 2 produits 17 et 1 produit 1, au prix du jour

# CA-SUIVI-09 (WEB-REORDER-02)
Étant donné la même commande et le produit 1 épuisé
Quand je clique sur « Commander à nouveau »
Alors seul le produit 17 est ajouté et le message nomme le produit 1
```

**Sélecteurs de test** : `order-reorder`

### 5.9 Compte

#### EF-COMPTE-01 : Créer un compte

**Besoin.** En tant que visiteur, je veux créer un compte afin de commander.

**Accès.** « Créer un compte », `#/register`.

**Préconditions.** Aucune.

**Parcours nominal**

1. Le visiteur remplit le formulaire et accepte les conditions.
2. Le compte est créé et la session s'ouvre.

**Parcours alternatifs et erreurs**

| Cas              | Déclencheur                                                   | Comportement attendu         | Message exact                                                            | Code d'erreur      |
| ---------------- | ------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------ | ------------------ |
| Champ invalide   | Mot de passe faible, confirmation différente, e-mail invalide | Compte refusé, saisie gardée | « Certains champs sont invalides. {fields} »                             | `VALIDATION_ERROR` |
| Identifiant pris | Même identifiant, sans tenir compte de la casse               | Compte refusé                | « Cet identifiant existe déjà. Choisissez-en un autre. »                 | `USERNAME_TAKEN`   |
| E-mail pris      | Même e-mail                                                   | Compte refusé                | « Cet e-mail est déjà utilisé. Connectez-vous ou utilisez-en un autre. » | `EMAIL_TAKEN`      |

**Champs**

| Champ        | Obligatoire | Format et valeurs                                    | Valeur par défaut | Contrôle  |
| ------------ | ----------- | ---------------------------------------------------- | ----------------- | --------- |
| Prénom, nom  | Oui         | De 1 à 60 caractères                                 | Vide              | À l'envoi |
| E-mail       | Oui         | 254 caractères au maximum                            | Vide              | À l'envoi |
| Identifiant  | Oui         | De 3 à 32 lettres, chiffres, `_`, `.` ou `-`         | Vide              | À l'envoi |
| Mot de passe | Oui         | De 8 à 128 caractères, avec une lettre et un chiffre | Vide              | À l'envoi |
| Confirmation | Oui         | Identique au mot de passe                            | Vide              | À l'envoi |
| Conditions   | Oui         | Case cochée                                          | Non cochée        | À l'envoi |
| Newsletter   | Non         | Case                                                 | Non cochée        | —         |

**Règles de gestion**

| ID            | Règle                                                                         | Source                                       | Preuve    |
| ------------- | ----------------------------------------------------------------------------- | -------------------------------------------- | --------- |
| `API-AUTH-01` | L'inscription contrôle les champs et ne garde jamais le mot de passe en clair | `src/backend/handlers/auth.js`, `authRoutes` | [Vérifié] |
| `API-AUTH-02` | L'identifiant et l'e-mail sont uniques, sans tenir compte de la casse         | `src/backend/handlers/auth.js`, `authRoutes` | [Vérifié] |
| `WEB-ACC-02`  | Après l'inscription, l'utilisateur est connecté                               | `src/ui/app.js`, `register`                  | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-COMPTE-01 (API-AUTH-01)
Quand je crée un compte avec des champs valides
Alors « Compte créé, vous êtes connecté(e). » s'affiche

# CA-COMPTE-02 (API-AUTH-02)
Quand je choisis l'identifiant "Standard_User"
Alors l'erreur USERNAME_TAKEN s'affiche

# CA-COMPTE-03 (API-AUTH-01)
Quand le mot de passe est "abcdefgh" (sans chiffre)
Alors le compte est refusé
Et avec "abcdefg1", il est accepté
```

**Sélecteurs de test** : `register-{id}`, `register-submit`

#### EF-COMPTE-02 : Se connecter et se déconnecter

**Besoin.** En tant que client, je veux ouvrir et fermer ma session.

**Accès.** « Se connecter », `#/login`.

**Préconditions.** Avoir un compte.

**Parcours nominal**

1. Le client saisit son identifiant et son mot de passe.
2. Il revient à la page protégée qu'il voulait ouvrir, sinon à la boutique.
3. La session dure 8 heures.

**Parcours alternatifs et erreurs**

| Cas               | Déclencheur                            | Comportement attendu                  | Message exact                                                     | Code d'erreur                |
| ----------------- | -------------------------------------- | ------------------------------------- | ----------------------------------------------------------------- | ---------------------------- |
| Identifiants faux | Compte inconnu ou mauvais mot de passe | Refus, même message dans les deux cas | « Identifiant ou mot de passe incorrect. Vérifiez votre saisie. » | `INVALID_CREDENTIALS`        |
| Trop d'échecs     | Tentative après 5 échecs               | Compte bloqué 15 minutes              | « Trop de tentatives. Réessayez dans 15 minutes. »                | `ACCOUNT_TEMPORARILY_LOCKED` |
| Compte verrouillé | `locked_user`                          | Refus permanent                       | « Ce compte est verrouillé. Utilisez un autre compte de démo. »   | `ACCOUNT_LOCKED`             |
| Session expirée   | Après 8 heures                         | Retour à la connexion                 | « Connectez-vous pour continuer. »                                | `AUTH_REQUIRED`              |

**Champs**

| Champ        | Obligatoire | Format et valeurs     | Valeur par défaut | Contrôle  |
| ------------ | ----------- | --------------------- | ----------------- | --------- |
| Identifiant  | Oui         | De 1 à 64 caractères  | Vide              | À l'envoi |
| Mot de passe | Oui         | De 1 à 128 caractères | Vide              | À l'envoi |

**Règles de gestion**

| ID            | Règle                                                                                                                                 | Source                                       | Preuve    |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | --------- |
| `API-AUTH-03` | 5 échecs bloquent le compte 15 minutes. Le 5e échec renvoie encore l'erreur habituelle, le blocage s'applique à la tentative suivante | `src/backend/handlers/auth.js`, `authRoutes` | [Vérifié] |
| `API-AUTH-04` | Une session dure 8 heures. La déconnexion la supprime                                                                                 | `src/backend/api.js`, `resolveUser`          | [Vérifié] |
| `WEB-ACC-01`  | Après la connexion, l'utilisateur revient à la page demandée                                                                          | `src/ui/app.js`, `login`                     | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-COMPTE-04 (WEB-ACC-01)
Étant donné un visiteur qui ouvre "#/orders"
Quand il se connecte avec standard_user
Alors il arrive sur "Mes commandes"

# CA-COMPTE-05 (API-AUTH-03)
Étant donné 5 mots de passe faux pour premium_user
Quand je saisis le bon mot de passe
Alors l'erreur ACCOUNT_TEMPORARILY_LOCKED s'affiche
Et après 15 minutes, la connexion réussit

# CA-COMPTE-06 (API-AUTH-04)
Étant donné une session ouverte à 10:00
Quand il est 18:00
Alors la session n'est plus valable
```

**Sélecteurs de test** : `nav-{id}`, `login-username`, `login-password`, `login-submit`, `logout`

#### EF-COMPTE-03 : Modifier son profil

**Besoin.** En tant que client, je veux corriger mes informations et mon adresse.

**Accès.** Menu « Profil », `#/profile`.

**Préconditions.** Être connecté.

**Parcours nominal**

1. Le client modifie ses informations et enregistre.
2. L'adresse préremplit les prochaines commandes.

**Parcours alternatifs et erreurs**

| Cas                | Déclencheur                       | Comportement attendu | Message exact                                                            | Code d'erreur      |
| ------------------ | --------------------------------- | -------------------- | ------------------------------------------------------------------------ | ------------------ |
| Adresse incomplète | Une partie seulement de l'adresse | Refus                | « Certains champs sont invalides. {fields} »                             | `VALIDATION_ERROR` |
| E-mail pris        | E-mail d'un autre compte          | Refus                | « Cet e-mail est déjà utilisé. Connectez-vous ou utilisez-en un autre. » | `EMAIL_TAKEN`      |

**Champs**

| Champ                             | Obligatoire   | Format et valeurs                                         | Valeur par défaut | Contrôle  |
| --------------------------------- | ------------- | --------------------------------------------------------- | ----------------- | --------- |
| Prénom, nom, e-mail               | Oui           | Comme à l'inscription                                     | Compte            | À l'envoi |
| Téléphone                         | Non           | De 6 à 20 chiffres, espaces, points, tirets, `+` au début | Vide              | À l'envoi |
| Adresse, ville, code postal, pays | Tous ou aucun | Code postal de 3 à 12 caractères, pays dans la liste      | Compte            | À l'envoi |

**Règles de gestion**

| ID             | Règle                                                    | Source                                             | Preuve    |
| -------------- | -------------------------------------------------------- | -------------------------------------------------- | --------- |
| `API-ACC-01`   | Le client lit et corrige son profil                      | `src/backend/handlers/account.js`, `accountRoutes` | [Vérifié] |
| `WEB-ACC-03`   | Le profil, les préférences et la langue sont modifiables | `src/ui/views/account.js`, `profileView`           | [Vérifié] |
| `RG-COMPTE-01` | L'adresse est complète ou absente                        | `src/backend/schemas.js`, `ProfileUpdateSchema`    | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-COMPTE-07 (API-ACC-01)
Quand je change ma ville et que j'enregistre
Alors « Profil enregistré. » s'affiche

# CA-COMPTE-08 (RG-COMPTE-01)
Quand j'efface seulement le code postal
Alors l'erreur VALIDATION_ERROR s'affiche
```

**Sélecteurs de test** : `profile-{id}`, `profile-submit`

#### EF-COMPTE-04 : Changer son mot de passe

**Besoin.** En tant que client, je veux changer mon mot de passe afin de protéger mon compte.

**Accès.** Bas de la vue Profil.

**Préconditions.** Client connecté.

**Parcours nominal**

1. Le client saisit son mot de passe actuel, le nouveau et sa confirmation.
2. Le système enregistre le nouveau mot de passe et ferme les autres sessions du compte. La session en cours reste ouverte.
3. « Mot de passe modifié. » s'affiche et un e-mail simulé est créé.

**Parcours alternatifs et erreurs**

| Cas                           | Déclencheur                                       | Comportement attendu                       | Message exact                                                     | Code d'erreur                |
| ----------------------------- | ------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------- | ---------------------------- |
| Mot de passe actuel faux      | Mauvaise saisie                                   | Mot de passe inchangé                      | « Identifiant ou mot de passe incorrect. Vérifiez votre saisie. » | `INVALID_CREDENTIALS`        |
| 5 échecs                      | Mauvaises saisies répétées                        | Changement et connexion bloqués 15 minutes | « Trop de tentatives. Réessayez dans 15 minutes. »                | `ACCOUNT_TEMPORARILY_LOCKED` |
| Nouveau mot de passe invalide | Trop faible, identique à l'actuel ou mal confirmé | Mot de passe inchangé, champ marqué        | « Certains champs sont invalides. {fields} »                      | `VALIDATION_ERROR`           |

**Champs**

| Champ                | Obligatoire | Format et valeurs                                                   | Valeur par défaut | Contrôle  |
| -------------------- | ----------- | ------------------------------------------------------------------- | ----------------- | --------- |
| Mot de passe actuel  | Oui         | Texte                                                               | Vide              | À l'envoi |
| Nouveau mot de passe | Oui         | 8 à 128 caractères, une lettre et un chiffre, différent de l'actuel | Vide              | À l'envoi |
| Confirmation         | Oui         | Identique au nouveau                                                | Vide              | À l'envoi |

**Règles de gestion**

| ID           | Règle                                                                                  | Source                                             | Preuve    |
| ------------ | -------------------------------------------------------------------------------------- | -------------------------------------------------- | --------- |
| `API-PWD-01` | Le changement ferme les autres sessions du compte, pas la session en cours             | `src/backend/handlers/account.js`, `accountRoutes` | [Vérifié] |
| `API-PWD-02` | Les échecs comptent avec ceux de la connexion : 5 échecs bloquent le compte 15 minutes | `src/backend/handlers/auth.js`, `recordFailure`    | [Vérifié] |
| `WEB-PWD-01` | Le formulaire marque le champ à corriger et se vide après un succès                    | `src/ui/views/account.js`, `profileView`           | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-COMPTE-09 (API-PWD-01)
Étant donné standard_user connecté dans deux navigateurs avec l'API Node
Quand il change son mot de passe dans le premier
Alors le second doit se reconnecter avec le nouveau mot de passe

# CA-COMPTE-10 (API-PWD-02)
Étant donné 5 mots de passe actuels faux
Quand je saisis le bon
Alors l'erreur ACCOUNT_TEMPORARILY_LOCKED s'affiche
```

**Sélecteurs de test** : `password-current`, `password-new`, `password-confirm`, `password-submit`

### 5.10 Fidélité

#### EF-FID-01 : Gagner et utiliser des points de fidélité

**Besoin.** En tant que client, je veux gagner des points et les utiliser.

**Accès.** Menu « Fidélité », `#/loyalty`. Utilisation à l'étape 2 de la commande.

**Préconditions.** Être connecté.

**Parcours nominal**

1. Les points sont crédités quand la commande passe à « Livrée ».
2. La vue affiche le solde, sa valeur, le niveau, les points manquants et l'historique.
3. À la commande, le client choisit le nombre de points à utiliser.

**Parcours alternatifs et erreurs**

| Cas               | Déclencheur               | Comportement attendu | Message exact                                                      | Code d'erreur                  |
| ----------------- | ------------------------- | -------------------- | ------------------------------------------------------------------ | ------------------------------ |
| Nombre invalide   | 50 points                 | Refus                | « Utilisez vos points par tranches de 100. »                       | `LOYALTY_INVALID_POINTS`       |
| Solde insuffisant | Plus que le solde         | Refus                | « Solde de points insuffisant. »                                   | `LOYALTY_INSUFFICIENT_BALANCE` |
| Plafond dépassé   | Plus de 30 % des articles | Refus                | « Maximum {maxPoints} points pour ce panier (30 % des articles). » | `LOYALTY_REDEEM_TOO_HIGH`      |

**Champs**

| Champ             | Obligatoire | Format et valeurs | Valeur par défaut | Contrôle    |
| ----------------- | ----------- | ----------------- | ----------------- | ----------- |
| Points à utiliser | Non         | Multiple de 100   | 0                 | À l'étape 2 |

**Règles de gestion**

| ID           | Règle                                                                                                                     | Source                                     | Preuve    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | --------- |
| `ENG-LOY-01` | 1 point par euro entier payé sur les articles, multiplié par 1,25 au niveau Argent et par 1,5 au niveau Or                | `src/engine/loyalty.js`, `pointsEarned`    | [Vérifié] |
| `ENG-LOY-02` | Le niveau dépend des points gagnés sur 365 jours : Argent dès 500, Or dès 1 500                                           | `src/engine/loyalty.js`, `tierFor`         | [Vérifié] |
| `ENG-LOY-03` | 100 points valent 5 €, dans la limite du solde et de 30 % des articles après code promo                                   | `src/engine/loyalty.js`, `redemptionValue` | [Vérifié] |
| `ENG-LOY-04` | Le solde additionne les gains et les restitutions, et soustrait les utilisations et les retraits. Il n'est jamais négatif | `src/engine/loyalty.js`, `loyaltyBalance`  | [Vérifié] |
| `WEB-ACC-05` | La vue affiche « Niveau maximal atteint » pour un client Or                                                               | `src/ui/views/account.js`, `loyaltyView`   | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FID-01 (ENG-LOY-03)
Étant donné premium_user (620 points) avec 1 produit 3 à 129,99 €
Quand j'utilise 600 points
Alors la remise est 30,00 € et le total 99,99 €

# CA-FID-02 (ENG-LOY-03)
Quand premium_user saisit 700 points
Alors l'erreur LOYALTY_INSUFFICIENT_BALANCE s'affiche

# CA-FID-03 (ENG-LOY-02)
Étant donné 499 points gagnés sur 365 jours
Alors le niveau est Bronze
Et avec 500 points, il est Argent
```

**Sélecteurs de test** : `loyalty-balance`, `loyalty-tier`, `loyalty-history`, `loyalty-redeem`

### 5.11 Données personnelles

#### EF-RGPD-01 : Choisir ses cookies

**Besoin.** En tant que visiteur, je veux accepter ou refuser les traceurs.

**Accès.** Bandeau à la première visite. « Gérer mes cookies » en pied de page.

**Préconditions.** Aucune.

**Parcours nominal**

1. Le visiteur accepte tout, refuse tout ou personnalise.
2. Le choix est gardé dans le navigateur, et une preuve datée est envoyée au back-end.

**Champs**

| Champ             | Obligatoire | Format et valeurs | Valeur par défaut | Contrôle |
| ----------------- | ----------- | ----------------- | ----------------- | -------- |
| Mesure d'audience | Non         | Case              | Non cochée        | —        |
| Personnalisation  | Non         | Case              | Non cochée        | —        |

**Règles de gestion**

| ID            | Règle                                                                                       | Source                                             | Preuve    |
| ------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------- | --------- |
| `WEB-RGPD-01` | « Tout refuser » est aussi visible que « Tout accepter ». Aucune case n'est cochée d'avance | `src/ui/views/layout.js`, `consentBanner`          | [Vérifié] |
| `WEB-RGPD-03` | Le choix est redemandé après 182 jours, ou si la version de la politique change             | `src/ui/app.js`, `checkConsent`                    | [Vérifié] |
| `ENG-PRIV-03` | Le choix expire 182 jours après avoir été donné                                             | `src/engine/privacy.js`, `consentExpired`          | [Vérifié] |
| `API-ACC-02`  | Le back-end enregistre une preuve pour chaque choix de cookies ou de newsletter             | `src/backend/handlers/account.js`, `recordConsent` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RGPD-01 (WEB-RGPD-01)
Étant donné une première visite
Quand je clique sur "Tout refuser"
Alors le bandeau disparaît et « Vos choix ont été enregistrés. » s'affiche

# CA-RGPD-02 (ENG-PRIV-03)
Étant donné un choix fait le 1er janvier 2026
Alors il est valable le 1er juillet
Et redemandé le 2 juillet (182 jours)
```

**Sélecteurs de test** : `consent-banner`, `consent-accept-all`, `consent-reject-all`, `consent-customize`, `consent-save`, `consent-manage`

#### EF-RGPD-02 : Exercer ses droits sur ses données

**Besoin.** En tant que client, je veux exporter ou supprimer mes données.

**Accès.** Menu « Mes données », `#/my-data`.

**Préconditions.** Être connecté.

**Parcours nominal**

1. **Export** : un fichier JSON contient le compte, les commandes, les avis, les favoris, les points, les alertes et les consentements.
2. **Newsletter** : le client donne ou retire son accord.
3. **Suppression** : le client confirme avec son mot de passe. Le compte, les favoris, les points, les alertes et les sessions sont supprimés. Les commandes sont gardées, détachées du compte.

**Parcours alternatifs et erreurs**

| Cas                  | Déclencheur | Comportement attendu | Message exact                                                     | Code d'erreur         |
| -------------------- | ----------- | -------------------- | ----------------------------------------------------------------- | --------------------- |
| Mauvais mot de passe | Suppression | Compte gardé         | « Identifiant ou mot de passe incorrect. Vérifiez votre saisie. » | `INVALID_CREDENTIALS` |

**Champs**

| Champ        | Obligatoire    | Format et valeurs      | Valeur par défaut | Contrôle  |
| ------------ | -------------- | ---------------------- | ----------------- | --------- |
| Mot de passe | Pour supprimer | Mot de passe du compte | Vide              | À l'envoi |

**Règles de gestion**

| ID           | Règle                                                                                                                                                                                                                                                            | Source                                          | Preuve    |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------- |
| `API-ACC-03` | L'export contient toutes les données du compte, sans le mot de passe                                                                                                                                                                                             | `src/backend/handlers/account.js`, `exportData` | [Vérifié] |
| `API-ACC-04` | Les devis, les clés d'idempotence et les autres données du client sont supprimés. Après la suppression, les commandes portent un pseudonyme `deleted-…`. L'adresse de livraison y reste, car elle figure sur la facture. Les avis deviennent « Former customer » | `src/backend/handlers/account.js`, `eraseUser`  | [Vérifié] |
| `WEB-ACC-04` | La vue permet l'export, le choix de la newsletter et la suppression                                                                                                                                                                                              | `src/ui/views/account.js`, `myDataView`         | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RGPD-03 (API-ACC-03)
Quand je clique sur "Exporter mes données"
Alors un fichier qa-demo-store-export-<date>.json est téléchargé
Et il ne contient pas de mot de passe

# CA-RGPD-04 (API-ACC-04)
Quand je supprime mon compte avec un mauvais mot de passe
Alors le compte existe toujours

# CA-RGPD-05 (API-ACC-04)
Quand je supprime mon compte avec le bon mot de passe
Alors « Votre compte a été supprimé. » s'affiche
Et je ne peux plus me connecter
```

**Sélecteurs de test** : `my-data-export`, `my-data-newsletter`, `my-data-delete-password`, `my-data-delete`

#### EF-RGPD-03 : Lire la politique de confidentialité

**Besoin.** En tant que visiteur, je veux savoir comment mes données sont utilisées.

**Accès.** Pied de page, `#/privacy`.

**Préconditions.** Aucune.

**Parcours nominal**

1. La page présente le responsable, les finalités, les durées, les destinataires, les droits, les cookies, la sécurité et le contact.

**Règles de gestion**

| ID           | Règle                                                                                       | Source                               | Preuve    |
| ------------ | ------------------------------------------------------------------------------------------- | ------------------------------------ | --------- |
| `RG-RGPD-01` | La politique porte la version `2026-10`. Un changement de version redemande le consentement | `src/ui/state.js`, `CONSENT_VERSION` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RGPD-06 (EF-RGPD-03)
Quand j'ouvre la politique de confidentialité
Alors ses 8 parties s'affichent
```

**Sélecteurs de test** : `privacy-policy`

### 5.12 Administration

#### EF-ADMIN-01 : Gérer les produits

**Besoin.** En tant qu'administrateur, je veux modifier le prix, le stock et la visibilité d'un produit.

**Accès.** Menu « Administration », `#/admin`.

**Préconditions.** Être connecté avec `admin_user`.

**Parcours nominal**

1. L'administrateur modifie une ligne et enregistre.
2. Le changement est visible aussitôt dans la boutique. Un retour en stock marque les alertes comme notifiées.

**Parcours alternatifs et erreurs**

| Cas          | Déclencheur     | Comportement attendu  | Message exact                                          | Code d'erreur         |
| ------------ | --------------- | --------------------- | ------------------------------------------------------ | --------------------- |
| Accès refusé | Client connecté | Page « Accès refusé » | « Vous n'avez pas les droits pour ouvrir cette page. » | `FORBIDDEN` par l'API |

**Champs**

| Champ        | Obligatoire | Format et valeurs     | Valeur par défaut | Contrôle  |
| ------------ | ----------- | --------------------- | ----------------- | --------- |
| Stock        | Non         | Entier de 0 à 100 000 | Valeur actuelle   | À l'envoi |
| Prix TTC (€) | Non         | De 0,01 à 100 000 €   | Valeur actuelle   | À l'envoi |
| Actif        | Non         | Case                  | Valeur actuelle   | —         |

**Règles de gestion**

| ID           | Règle                                                               | Source                                         | Preuve    |
| ------------ | ------------------------------------------------------------------- | ---------------------------------------------- | --------- |
| `API-ADM-01` | L'administrateur voit et modifie tous les produits, même désactivés | `src/backend/handlers/admin.js`, `adminRoutes` | [Vérifié] |
| `WEB-ADM-01` | La vue modifie les produits et les statuts, et lance la purge       | `src/ui/views/admin.js`, `adminView`           | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-ADMIN-01 (API-ADM-01)
Étant donné admin_user
Quand je passe le stock du produit 9 à 30
Alors « Produit enregistré. » s'affiche
Et le produit 9 est "En stock" dans la boutique

# CA-ADMIN-02 (EF-ADMIN-01)
Étant donné standard_user connecté
Quand j'ouvre "#/admin"
Alors « Accès refusé » s'affiche
```

**Sélecteurs de test** : `admin-product-{id}`, `admin-stock-{id}`, `admin-price-{id}`, `admin-active-{id}`, `admin-save-{id}`

#### EF-ADMIN-02 : Suivre les commandes

**Besoin.** En tant qu'administrateur, je veux faire avancer les commandes.

**Accès.** `#/admin`, partie « Commandes ».

**Préconditions.** Être administrateur.

**Parcours nominal**

1. La vue liste toutes les commandes, de la plus récente à la plus ancienne.
2. Chaque commande propose seulement les statuts suivants permis.

**Parcours alternatifs et erreurs**

| Cas                        | Déclencheur                               | Comportement attendu | Message exact                                     | Code d'erreur        |
| -------------------------- | ----------------------------------------- | -------------------- | ------------------------------------------------- | -------------------- |
| Transition interdite       | Par l'API                                 | Refus                | « Ce changement de statut n'est pas autorisé. »   | `INVALID_TRANSITION` |
| Remboursement sans demande | Par l'API, si la demande de retour manque | Refus                | « Aucune demande de retour pour cette commande. » | `NO_RETURN_REQUEST`  |

**Règles de gestion**

| ID            | Règle                                                                                          | Source                                         | Preuve    |
| ------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------- |
| `API-ADM-02`  | L'administrateur voit toutes les commandes et respecte les transitions                         | `src/backend/handlers/admin.js`, `adminRoutes` | [Vérifié] |
| `RG-ADMIN-01` | « Livrée » crédite les points. « Remboursée » remet les articles en stock et retire les points | `src/backend/services.js`, `changeStatus`      | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-ADMIN-03 (API-ADM-02)
Étant donné une commande "Expédiée"
Quand admin_user clique sur "Livrée"
Alors le statut change et les points du client sont crédités

# CA-ADMIN-04 (ENG-ORD-01)
Quand je passe une commande "Annulée" à "Expédiée" par l'API
Alors la réponse est 409 INVALID_TRANSITION
```

**Sélecteurs de test** : `admin-order-{id}`, `admin-status-{id}`

#### EF-ADMIN-03 : Suivre les ventes et le réapprovisionnement

**Besoin.** En tant qu'administrateur, je veux connaître les ventes et savoir quoi recommander.

**Accès.** `#/admin`, parties « Tableau de bord » et « Réapprovisionnement ».

**Préconditions.** Être administrateur.

**Parcours nominal**

1. Par défaut, la période va du premier jour du mois à aujourd'hui.
2. La vue affiche le chiffre d'affaires TTC et HT, le nombre de commandes, le panier moyen, les taux d'annulation et de retour, les 5 meilleures ventes et les ventes par catégorie.
3. Le tableau de réapprovisionnement liste les produits à recommander.

**Parcours alternatifs et erreurs**

| Cas              | Déclencheur        | Comportement attendu | Message exact                                      | Code d'erreur    |
| ---------------- | ------------------ | -------------------- | -------------------------------------------------- | ---------------- |
| Période inversée | Début après la fin | Refus                | « La date de début doit précéder la date de fin. » | `INVALID_PERIOD` |
| Aucune vente     | Période vide       | Message              | « Aucune vente sur la période. »                   | —                |

**Champs**

| Champ  | Obligatoire | Format et valeurs | Valeur par défaut | Contrôle  |
| ------ | ----------- | ----------------- | ----------------- | --------- |
| Du, Au | Oui         | Date              | Mois en cours     | À l'envoi |

**Règles de gestion**

| ID           | Règle                                                                                                   | Source                                          | Preuve    |
| ------------ | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------- |
| `ENG-KPI-01` | Le chiffre d'affaires exclut les commandes annulées et déduit les remboursements                        | `src/engine/analytics.js`, `computeKpis`        | [Vérifié] |
| `ENG-KPI-02` | Le taux de retour se calcule sur les commandes livrées, en retour ou remboursées                        | `src/engine/analytics.js`, `computeKpis`        | [Vérifié] |
| `ENG-KPI-03` | À égalité, les classements suivent un ordre fixe                                                        | `src/engine/analytics.js`, `computeKpis`        | [Vérifié] |
| `ENG-INV-01` | Le seuil de commande couvre 10 jours de ventes moyennes, mesurées sur 30 jours                          | `src/engine/inventory.js`, `reorderSuggestions` | [Vérifié] |
| `ENG-INV-02` | La quantité suggérée couvre 40 jours de ventes. Un produit en rupture sans vente est suggéré à 5 unités | `src/engine/inventory.js`, `reorderSuggestions` | [Vérifié] |
| `API-ADM-03` | La suggestion utilise les ventes et le stock actuels                                                    | `src/backend/handlers/admin.js`, `adminRoutes`  | [Vérifié] |
| `WEB-ADM-02` | La liste s'affiche dans le scénario `low-stock`                                                         | `src/ui/views/admin.js`, `adminView`            | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-ADMIN-05 (ENG-INV-02)
Étant donné le scénario "default"
Alors le produit 9 est suggéré avec 5 unités

# CA-ADMIN-06 (EF-ADMIN-03)
Quand la date de début est après la date de fin
Alors l'erreur INVALID_PERIOD s'affiche
```

**Sélecteurs de test** : `kpi-{id}`, `kpi-from`, `kpi-to`, `kpi-chart`, `reorder-{id}`

#### EF-ADMIN-04 : Purger les données anciennes

**Besoin.** En tant qu'administrateur, je veux appliquer les durées de conservation.

**Accès.** `#/admin`, partie « Purge RGPD ».

**Préconditions.** Être administrateur.

**Parcours nominal**

1. L'administrateur lance la purge.
2. La vue affiche le nombre d'éléments supprimés par type.

**Règles de gestion**

| ID            | Règle                                                                                         | Source                                       | Preuve    |
| ------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------- | --------- |
| `ENG-PRIV-01` | Chaque type de donnée a une durée de conservation (section 9)                                 | `src/engine/privacy.js`, `retentionDeadline` | [Vérifié] |
| `ENG-PRIV-02` | Une donnée est purgée à partir du jour d'échéance inclus                                      | `src/engine/privacy.js`, `retentionPlan`     | [Vérifié] |
| `API-ADM-04`  | Une seconde purge ne supprime rien de plus. Les comptes administrateurs ne sont jamais purgés | `src/backend/handlers/admin.js`, `purge`     | [Vérifié] |
| `API-ADM-05`  | La purge supprime aussi les devis et les sessions expirés                                     | `src/backend/handlers/admin.js`, `purge`     | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-ADMIN-07 (API-ADM-04)
Étant donné le scénario "rgpd-expired"
Quand admin_user lance la purge
Alors 1 compte, 1 commande, 1 preuve, 1 journal et 1 alerte sont purgés
Et une seconde purge affiche 0 partout
```

**Sélecteurs de test** : `admin-purge`, `admin-purge-result`

### 5.13 Préférences

#### EF-PREF-01 : Régler l'affichage et la langue

**Besoin.** En tant qu'utilisateur, je veux adapter l'interface à mes habitudes.

**Accès.** Boutons FR, EN et « Mode sombre » de l'en-tête. Vue `#/preferences`, liée dans l'en-tête une fois connecté.

**Préconditions.** Aucune.

**Parcours nominal**

1. L'utilisateur choisit le thème, la langue, le tri, le nombre de produits par page et l'affichage de la barre QA.
2. Les choix sont gardés dans le navigateur.

**Champs**

| Champ             | Obligatoire | Format et valeurs | Valeur par défaut | Contrôle |
| ----------------- | ----------- | ----------------- | ----------------- | -------- |
| Thème             | Oui         | Clair, sombre     | Clair             | Liste    |
| Langue            | Oui         | Français, anglais | Voir WEB-I18N-01  | Liste    |
| Tri par défaut    | Oui         | 6 tris            | Nom (A → Z)       | Liste    |
| Produits par page | Oui         | 4, 8, 16          | 8                 | Liste    |
| Barre d'outils QA | Non         | Case              | Non cochée        | —        |

**Règles de gestion**

| ID            | Règle                                                                                                                             | Source                                 | Preuve            |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ----------------- |
| `WEB-I18N-01` | La langue vient de l'URL, puis de la préférence, puis du navigateur, sinon c'est le français. Dates et montants suivent la langue | `src/i18n/index.js`, `detectLang`      | [Vérifié]         |
| `WEB-I18N-02` | Le français et l'anglais ont les mêmes textes                                                                                     | `src/i18n/fr.json`, `src/i18n/en.json` | [Vérifié]         |
| `RG-PREF-01`  | Le thème du système n'est pas pris en compte                                                                                      | `src/ui/app.js`, `App`                 | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-PREF-01 (WEB-I18N-01)
Quand j'ouvre l'application avec "?lang=en"
Alors l'interface est en anglais

# CA-PREF-02 (EF-PREF-01)
Quand j'active le mode sombre et que je recharge la page
Alors le mode sombre est toujours actif
```

**Sélecteurs de test** : `lang-{id}`, `theme-toggle`, `preferences-submit`

### 5.14 Outils QA

#### EF-QA-01 : Préparer un état de test

**Besoin.** En tant que testeur, je veux des données, une horloge et des identifiants prévisibles.

**Accès.** Barre QA (`?qa=1`), paramètres d'URL, API `/demo/*`.

**Préconditions.** Mode démo actif.

**Parcours nominal**

1. Le testeur charge un scénario (section 10).
2. Il fige l'horloge ou revient à l'heure réelle.
3. Il fixe une graine pour obtenir des numéros prévisibles.

**Parcours alternatifs et erreurs**

| Cas              | Déclencheur      | Comportement attendu | Message exact                                | Code d'erreur      |
| ---------------- | ---------------- | -------------------- | -------------------------------------------- | ------------------ |
| Horloge invalide | Date sans fuseau | Réglage ignoré       | « Certains champs sont invalides. {fields} » | `VALIDATION_ERROR` |

**Champs**

| Champ    | Obligatoire | Format et valeurs    | Valeur par défaut | Contrôle  |
| -------- | ----------- | -------------------- | ----------------- | --------- |
| Scénario | Oui         | 6 scénarios          | `default`         | Liste     |
| Figer à  | Non         | ISO 8601 avec fuseau | Vide              | À l'envoi |

**Règles de gestion**

| ID           | Règle                                                                                     | Source                                           | Preuve    |
| ------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------ | --------- |
| `WEB-QA-01`  | Les paramètres `qa`, `now`, `seed`, `lang`, `latency` et `fail` sont lus au chargement    | `src/ui/app.js`, `start`                         | [Vérifié] |
| `WEB-QA-02`  | La barre QA change le scénario, l'horloge, la latence et les pannes                       | `src/ui/views/layout.js`, `qaToolbar`            | [Vérifié] |
| `API-SYS-01` | Les routes `/demo/*` n'existent qu'en mode démo                                           | `src/backend/api.js`, `createApi`                | [Vérifié] |
| `API-SYS-02` | Un reset recharge le scénario, garde l'horloge et ferme les sessions                      | `src/backend/handlers/system.js`, `systemRoutes` | [Vérifié] |
| `API-SYS-03` | `loyalty-gold` place `standard_user` au niveau Or                                         | `src/backend/seed.js`, `seedScenario`            | [Vérifié] |
| `API-SYS-04` | Un reset sans scénario charge `default`                                                   | `src/backend/handlers/system.js`, `systemRoutes` | [Vérifié] |
| `RG-QA-01`   | L'horloge figée reste active après le retrait de `now` de l'URL. « Temps réel » la libère | `src/backend/api.js`, `resolveNow`               | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-01 (API-SYS-02)
Étant donné la barre QA
Quand je charge "order-history"
Alors « Données de démo réinitialisées (scénario order-history). » s'affiche

# CA-QA-02 (WEB-QA-01)
Quand j'ouvre "?qa=1&now=2026-12-31T23:59:30%2B01:00"
Alors la barre QA affiche l'horloge "figée"

# CA-QA-03 (EF-QA-01)
Quand j'ouvre "?now=hier"
Alors un message d'erreur s'affiche et l'horloge reste réelle
```

**Sélecteurs de test** : `qa-toolbar`, `qa-info`, `qa-scenario`, `qa-reset`, `qa-clock`, `qa-clock-freeze`, `qa-clock-real`, `reset-demo`

#### EF-QA-02 : Simuler lenteur et pannes

**Besoin.** En tant que testeur, je veux provoquer des erreurs réseau.

**Accès.** Barre QA, `?latency=<ms>`, `?fail=<route>:<code>`.

**Préconditions.** Aucune.

**Parcours nominal**

1. Le testeur saisit une latence ou une liste de pannes, par exemple `quotes:503,products:500`.
2. Les appels suivants sont retardés ou échouent sans être envoyés.

**Parcours alternatifs et erreurs**

| Cas           | Déclencheur    | Comportement attendu | Message exact                               | Code d'erreur      |
| ------------- | -------------- | -------------------- | ------------------------------------------- | ------------------ |
| Panne simulée | Route en panne | État d'erreur        | « Panne simulée par la barre d'outils QA. » | `INJECTED_FAILURE` |

**Champs**

| Champ        | Obligatoire | Format et valeurs                  | Valeur par défaut | Contrôle                       |
| ------------ | ----------- | ---------------------------------- | ----------------- | ------------------------------ |
| Latence (ms) | Non         | De 0 à 30 000                      | 0                 | Ramenée dans les limites       |
| Pannes       | Non         | `route:code`, code à partir de 400 | Vide              | Une règle invalide est ignorée |

**Règles de gestion**

| ID          | Règle                                                                               | Source                                  | Preuve    |
| ----------- | ----------------------------------------------------------------------------------- | --------------------------------------- | --------- |
| `WEB-QA-03` | Une panne réseau affiche un état d'erreur clair                                     | `src/client/api-client.js`, `ApiClient` | [Vérifié] |
| `RG-QA-02`  | La route est le premier mot après `/api/v1/` : `orders` bloque aussi `/orders/<id>` | `src/client/api-client.js`, `ApiClient` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-04 (WEB-QA-03)
Quand j'ouvre "?fail=products:500"
Alors la vue passe à l'état "error" avec le message de panne simulée

# CA-QA-05 (EF-QA-02)
Quand j'ouvre "?latency=99999"
Alors chaque appel attend 30 secondes au maximum
```

**Sélecteurs de test** : `qa-latency`, `qa-fail`, `qa-apply`

#### EF-QA-03 : S'entraîner avec les comptes à problème

**Besoin.** En tant que testeur, je veux chercher des défauts volontaires.

**Accès.** Connexion avec un des 6 comptes à problème.

**Préconditions.** Défauts activés.

**Parcours nominal**

1. Le testeur se connecte avec un compte à problème.
2. Il compare le comportement avec celui de `standard_user` et avec cette spécification.

**Règles de gestion**

| ID              | Règle                                                                                    | Source                                 | Preuve    |
| --------------- | ---------------------------------------------------------------------------------------- | -------------------------------------- | --------- |
| `FAULT-PRB-01`  | `problem_user` : catalogue et commande, tests fonctionnels et visuels                    | `src/backend/faults.js`, `faultActive` | [Vérifié] |
| `FAULT-GLT-01`  | `glitch_user` : connexion, panier et commande, tests de synchronisation et de robustesse | `src/backend/faults.js`, `faultActive` | [Vérifié] |
| `FAULT-ERR-01`  | `error_user` : commande et messages, tests de la gestion des erreurs                     | `src/backend/faults.js`, `faultActive` | [Vérifié] |
| `FAULT-RND-01`  | `rounding_user` : totaux et TVA, tests de calcul                                         | `src/backend/faults.js`, `faultActive` | [Vérifié] |
| `FAULT-A11Y-01` | `a11y_user` : formulaires, clavier et prix, tests d'accessibilité                        | `src/ui/faults.js`, `webFault`         | [Vérifié] |
| `FAULT-I18N-01` | `i18n_user` : panier et dates, tests de traduction                                       | `src/ui/faults.js`, `webFault`         | [Vérifié] |
| `RG-QA-03`      | Un défaut touche seulement son compte. `QADS_FAULTS=0` les désactive sur l'API Node      | `server/start.js`, `readConfig`        | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-06 (RG-QA-03)
Étant donné un parcours fait avec un compte à problème
Quand je refais le même parcours avec standard_user
Alors le comportement est conforme à cette spécification, hors écarts connus
```

**Sélecteurs de test** : `qa-info`

#### EF-QA-04 : Reprendre après un démarrage impossible

**Besoin.** En tant que testeur, je veux un message clair si l'application ne démarre pas.

**Accès.** Automatique au chargement.

**Préconditions.** Aucune.

**Parcours nominal**

1. Un message de chargement s'affiche aussitôt.
2. En cas d'échec, l'écran explique le problème et propose « Effacer les données locales et recharger ».
3. Si le navigateur bloque le stockage, l'application fonctionne en mémoire.

**Règles de gestion**

| ID            | Règle                                                              | Source                                               | Preuve    |
| ------------- | ------------------------------------------------------------------ | ---------------------------------------------------- | --------- |
| `WEB-BOOT-03` | Un échec affiche une explication, jamais une page blanche          | `src/ui/boot.js`, `showBootError`                    | [Vérifié] |
| `WEB-BOOT-06` | Le bouton efface les données de toutes les versions, puis recharge | `src/ui/boot.js`, `clearLocalData`                   | [Vérifié] |
| `WEB-BOOT-02` | Sans stockage, les données durent le temps de la page              | `src/backend/local-backend.js`, `createBrowserStore` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-07 (WEB-BOOT-02)
Étant donné un navigateur qui bloque le stockage
Quand j'ouvre l'application avec "?qa=1"
Alors la boutique s'affiche
Et la barre QA indique « local (mémoire) »
```

**Sélecteurs de test** : `boot-reset`

#### EF-QA-05 : Suivre des exercices QA

**Besoin.** En tant que testeur, je veux des exercices guidés afin de m'entraîner avec un objectif.

**Accès.** Lien « Exercices QA » du pied de page, ou `#/exercises`.

**Préconditions.** Aucune.

**Parcours nominal**

1. Le testeur choisit un niveau : débutant, intermédiaire ou avancé.
2. Chaque exercice donne un objectif, un compte et un point de départ.
3. Il clique sur « Commencer », puis coche l'exercice une fois fait. La progression reste dans le navigateur.

**Champs**

| Champ  | Obligatoire | Format et valeurs                     | Valeur par défaut | Contrôle |
| ------ | ----------- | ------------------------------------- | ----------------- | -------- |
| Niveau | Non         | Tous, débutant, intermédiaire, avancé | Tous              | Liste    |
| Fait   | Non         | Case                                  | Non cochée        | —        |

**Règles de gestion**

| ID           | Règle                                                                     | Source                                       | Preuve    |
| ------------ | ------------------------------------------------------------------------- | -------------------------------------------- | --------- |
| `WEB-EXO-01` | 16 exercices, filtrés par niveau. La progression survit à un rechargement | `src/ui/views/exercises.js`, `exercisesView` | [Vérifié] |
| `WEB-EXO-02` | Un exercice ne donne jamais la solution                                   | `src/ui/exercises.js`, `EXERCISES`           | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-08 (WEB-EXO-01)
Étant donné la vue Exercices QA
Quand je choisis « Débutant »
Alors 6 exercices s'affichent

# CA-QA-09 (WEB-EXO-01)
Étant donné l'exercice EXO-01 coché
Quand je recharge la page
Alors il est encore coché
```

**Sélecteurs de test** : `nav-{id}`, `exercise-level`, `exercises-progress`, `exercise-{id}`, `exercise-start-{id}`, `exercise-done-{id}`

#### EF-QA-06 : Consulter les e-mails simulés

**Besoin.** En tant que testeur, je veux voir les e-mails que la boutique aurait envoyés.

**Accès.** Lien « E-mails simulés » du pied de page, ou `#/emails`.

**Préconditions.** Client connecté. Chacun voit seulement ses e-mails.

**Parcours nominal**

1. Un événement crée un e-mail : inscription, accord pour la newsletter, mot de passe changé, commande confirmée, expédiée, livrée ou annulée, retour demandé ou remboursé, produit de retour en stock.
2. La vue affiche les e-mails du plus récent au plus ancien, dans la langue de l'interface.
3. Un lien mène à la commande ou au produit concerné.

**Parcours alternatifs et erreurs**

| Cas          | Déclencheur           | Comportement attendu | Message exact    | Code d'erreur |
| ------------ | --------------------- | -------------------- | ---------------- | ------------- |
| Aucun e-mail | Compte sans événement | État vide            | « Aucun e-mail » | —             |

**Règles de gestion**

| ID            | Règle                                                                                                          | Source                                         | Preuve    |
| ------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------- |
| `API-MAIL-01` | Un e-mail par changement de statut d'une commande. Un client ne lit que ses e-mails                            | `src/backend/emails.js`, `sendStatusEmail`     | [Vérifié] |
| `API-MAIL-02` | Une alerte de stock crée un seul e-mail                                                                        | `src/backend/handlers/admin.js`, `adminRoutes` | [Vérifié] |
| `API-MAIL-03` | Les e-mails figurent dans l'export, disparaissent avec le compte et sont purgés après 1 an                     | `src/backend/handlers/account.js`, `eraseUser` | [Vérifié] |
| `API-MAIL-04` | Les e-mails ont leur propre numérotation : ils ne décalent pas les numéros de commande obtenus avec une graine | `src/backend/emails.js`, `sendEmail`           | [Vérifié] |
| `WEB-MAIL-01` | Le texte suit la langue de l'interface                                                                         | `src/ui/views/account.js`, `emailsView`        | [Vérifié] |
| `WEB-MAIL-02` | Chaque modèle d'e-mail a un objet et un texte                                                                  | `src/i18n/fr.json`                             | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-10 (API-MAIL-01)
Étant donné standard_user sans e-mail
Quand il passe une commande
Alors un e-mail « Commande … confirmée » affiche le numéro et le total

# CA-QA-11 (API-MAIL-02)
Étant donné une alerte sur le produit 9
Quand admin_user passe son stock à 5
Alors un seul e-mail « … est de retour en stock » apparaît

# CA-QA-12 (API-MAIL-03)
Étant donné un client qui a des e-mails
Quand il supprime son compte
Alors ses e-mails sont supprimés
```

**Sélecteurs de test** : `nav-{id}`, `email-{id}`, `email-subject-{id}`

## 6. Cycle de vie d'une commande

```mermaid
stateDiagram-v2
  [*] --> Processing : commande
  Processing --> Shipped : administrateur
  Processing --> Cancelled : client ou administrateur
  Shipped --> Delivered : administrateur
  Delivered --> ReturnRequested : client, sous 14 jours
  ReturnRequested --> Refunded : administrateur
  Cancelled --> [*]
  Refunded --> [*]
```

| Statut affiché | Valeur technique  | Effet à l'entrée                                             |
| -------------- | ----------------- | ------------------------------------------------------------ |
| En préparation | `Processing`      | Stock réservé, points utilisés débités, facture numérotée    |
| Expédiée       | `Shipped`         | Aucun                                                        |
| Livrée         | `Delivered`       | Date de livraison du jour, points gagnés crédités            |
| Annulée        | `Cancelled`       | Stock et points utilisés restitués                           |
| Retour demandé | `ReturnRequested` | Remboursement calculé et enregistré                          |
| Remboursée     | `Refunded`        | Articles remis en stock, points gagnés retirés en proportion |

La règle est `ENG-ORD-01` : toute autre transition est refusée.

## 7. Règles transverses

| ID            | Règle                                                                                                                                           | Source                                         | Preuve            |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------- |
| `RG-CMD-02`   | Une vue a 4 états : chargement, prête, vide, erreur. L'état est dans `data-state`                                                               | `src/ui/app.js`, `navigate`                    | [Vérifié]         |
| `WEB-NAV-03`  | Un message s'affiche en haut de page. Il disparaît au changement de page, sauf s'il annonce la nouvelle page                                    | `src/ui/app.js`, `say`                         | [Vérifié]         |
| `WEB-NAV-01`  | Une adresse inconnue ou mal encodée affiche « Page introuvable »                                                                                | `src/ui/core/router.js`, `parseHash`           | [Vérifié]         |
| `WEB-FORM-01` | Un formulaire refusé nomme les champs à corriger, les marque et place le focus sur le premier                                                   | `src/ui/views/components.js`, `fieldMessages`  | [Vérifié]         |
| `RG-CMD-04`   | Aucune confirmation n'est demandée pour annuler une commande, purger ou réinitialiser les données. Supprimer son compte demande le mot de passe | `src/ui/app.js`, `onClick`                     | [Lu dans le code] |
| `RG-CMD-05`   | Après un envoi refusé, la saisie du formulaire est gardée                                                                                       | `src/ui/app.js`, `captureForms`                | [Vérifié]         |
| `RG-CMD-06`   | À chaque changement de vue, le focus va sur le titre                                                                                            | `src/ui/app.js`, `render`                      | [Vérifié]         |
| `WEB-SEC-01`  | Tout texte affiché est neutralisé : une balise saisie dans un avis s'affiche comme du texte                                                     | `src/ui/core/html.js`, `html`                  | [Vérifié]         |
| `WEB-SEC-02`  | Un nom de produit malveillant dans le stockage reste sans effet                                                                                 | `src/ui/core/html.js`, `html`                  | [Vérifié]         |
| `SEC-07`      | Consulter, annuler, facturer ou retourner une commande vérifie à qui elle appartient                                                            | `src/backend/handlers/orders.js`, `ownedOrder` | [Vérifié]         |
| `SEC-08`      | Un champ non prévu est refusé : un client ne peut pas envoyer un prix (exception : EC-23)                                                       | `src/backend/validate.js`, `object`            | [Vérifié]         |

```gherkin
# CA-CMD-05 (RG-CMD-05)
Étant donné un formulaire d'inscription rempli avec un mot de passe trop faible
Quand je l'envoie
Alors le message indique le format attendu du mot de passe
Et mes champs sont encore remplis

# CA-CMD-06 (SEC-08)
Quand j'envoie un devis avec un champ "price" à l'API
Alors la réponse est 400 VALIDATION_ERROR avec le chemin "price"

# CA-CMD-11 (WEB-NAV-01)
Quand j'ouvre l'adresse "#/%"
Alors « Page introuvable » s'affiche

# CA-CMD-12 (WEB-NAV-03)
Étant donné le message « Ce produit n'existe pas ou n'est plus disponible. »
Quand j'ouvre le panier
Alors le message a disparu
```

## 8. Catalogue des messages

Textes exacts de `src/i18n/fr.json`. Les mots entre accolades sont remplacés par une valeur.

### 8.1 Erreurs du back-end

| Clé                                      | Texte                                                                                  | Condition d'affichage                                                               |
| ---------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `error.VALIDATION_ERROR`                 | Certains champs sont invalides. Corrigez-les puis réessayez.                           | Refus sans champ reconnu                                                            |
| `error.VALIDATION_FIELDS`                | Certains champs sont invalides. {fields}                                               | Champ absent ou invalide : {fields} donne le format attendu de chaque champ         |
| `error.BAD_REQUEST`                      | Requête invalide.                                                                      | Corps JSON illisible ou adresse mal encodée                                         |
| `error.INVALID_PERIOD`                   | La date de début doit précéder la date de fin.                                         | Date de début après la date de fin                                                  |
| `error.IDEMPOTENCY_KEY_REQUIRED`         | Requête incomplète. Rechargez la page puis réessayez.                                  | En-tête `Idempotency-Key` absent ou invalide (8 à 80 lettres, chiffres, `_` ou `-`) |
| `error.INVALID_LINES`                    | Le panier doit contenir entre 1 et 50 lignes.                                          | Panier vide, trop long ou avec un doublon                                           |
| `error.INVALID_QUANTITY`                 | Quantité invalide (1 à 20 par produit).                                                | Quantité hors de 1 à 20                                                             |
| `error.INVALID_AMOUNT`                   | Montant invalide.                                                                      | Montant négatif ou non entier                                                       |
| `error.INVALID_DATE`                     | Date invalide.                                                                         | Date impossible                                                                     |
| `error.UNKNOWN_SHIPPING_METHOD`          | Mode de livraison inconnu.                                                             | Mode de livraison inconnu                                                           |
| `error.AUTH_REQUIRED`                    | Connectez-vous pour continuer.                                                         | Route réservée aux clients, ou points utilisés sans compte                          |
| `error.INVALID_CREDENTIALS`              | Identifiant ou mot de passe incorrect. Vérifiez votre saisie.                          | Identifiant ou mot de passe faux                                                    |
| `error.CARD_DECLINED`                    | Paiement refusé par la banque (fictive). Essayez une autre carte.                      | Carte 4000 0000 0000 0002                                                           |
| `error.CARD_EXPIRED`                     | Carte expirée. Utilisez une autre carte de test.                                       | Carte 4000 0000 0000 0069                                                           |
| `error.FORBIDDEN`                        | Accès réservé aux administrateurs.                                                     | Route réservée aux administrateurs                                                  |
| `error.ACCOUNT_LOCKED`                   | Ce compte est verrouillé. Utilisez un autre compte de démo.                            | `locked_user` avec le bon mot de passe                                              |
| `error.NOT_FOUND`                        | Ressource introuvable.                                                                 | Route inconnue, ou route de démo hors mode démo                                     |
| `error.PRODUCT_NOT_FOUND`                | Ce produit n'existe pas ou n'est plus disponible.                                      | Produit inconnu, ou désactivé pour un client                                        |
| `error.REVIEW_NOT_FOUND`                 | Vous n'avez pas d'avis sur ce produit.                                                 | Avis à modifier ou supprimer absent                                                 |
| `error.ORDER_NOT_FOUND`                  | Commande introuvable.                                                                  | Commande inconnue ou d'un autre client                                              |
| `error.QUOTE_NOT_FOUND`                  | Le devis est introuvable. Revenez au panier.                                           | Devis inconnu ou d'un autre client                                                  |
| `error.METHOD_NOT_ALLOWED`               | Action non autorisée.                                                                  | Méthode HTTP non prévue. L'en-tête `Allow` liste les méthodes                       |
| `error.USERNAME_TAKEN`                   | Cet identifiant existe déjà. Choisissez-en un autre.                                   | Identifiant déjà pris                                                               |
| `error.EMAIL_TAKEN`                      | Cet e-mail est déjà utilisé. Connectez-vous ou utilisez-en un autre.                   | E-mail déjà pris                                                                    |
| `error.ALREADY_REVIEWED`                 | Vous avez déjà donné votre avis sur ce produit.                                        | Second avis sur un produit                                                          |
| `error.ALERT_EXISTS`                     | Vous serez déjà prévenu(e) du retour en stock.                                         | Alerte déjà active                                                                  |
| `error.PRODUCT_IN_STOCK`                 | Ce produit est en stock : ajoutez-le directement au panier.                            | Alerte sur un produit en stock                                                      |
| `error.OUT_OF_STOCK`                     | Stock insuffisant ({available} disponible(s)). Réduisez la quantité.                   | Quantité au-dessus du stock                                                         |
| `error.PRODUCT_UNAVAILABLE`              | Un produit n'est plus disponible. Retirez-le du panier.                                | Produit désactivé dans le panier                                                    |
| `error.QUOTE_ALREADY_USED`               | Ce devis a déjà servi. Revenez au panier.                                              | Devis déjà transformé en commande                                                   |
| `error.QUOTE_EXPIRED`                    | Le devis a expiré (15 minutes). Vérifiez votre panier puis recommencez.                | Devis de 15 minutes ou plus                                                         |
| `error.PRICE_CHANGED`                    | Les prix ont changé (nouveau total : {total}). Vérifiez votre panier.                  | Total recalculé différent du devis                                                  |
| `error.INVALID_TRANSITION`               | Ce changement de statut n'est pas autorisé.                                            | Changement de statut interdit                                                       |
| `error.NO_RETURN_REQUEST`                | Aucune demande de retour pour cette commande.                                          | Remboursement sans demande de retour                                                |
| `error.UNKNOWN_COUPON`                   | Code promo inconnu. Vérifiez l'orthographe.                                            | Code promo inconnu                                                                  |
| `error.COUPON_EXPIRED`                   | Ce code promo a expiré.                                                                | Code promo expiré                                                                   |
| `error.COUPON_MINIMUM_NOT_MET`           | Ce code nécessite {minimum} d'achats.                                                  | Minimum d'achat non atteint                                                         |
| `error.SHIPPING_NOT_AVAILABLE`           | Ce mode de livraison n'est pas disponible pour ce pays. Choisissez-en un autre.        | Mode indisponible pour la zone                                                      |
| `error.LOYALTY_INVALID_POINTS`           | Utilisez vos points par tranches de 100.                                               | Points qui ne sont pas un multiple de 100                                           |
| `error.LOYALTY_INSUFFICIENT_BALANCE`     | Solde de points insuffisant.                                                           | Points au-dessus du solde                                                           |
| `error.LOYALTY_REDEEM_TOO_HIGH`          | Maximum {maxPoints} points pour ce panier (30 % des articles).                         | Remise au-dessus de 30 % des articles                                               |
| `error.INSTALLMENTS_INVALID_COUNT`       | Choisissez 3 ou 4 échéances.                                                           | Nombre d'échéances différent de 3 ou 4                                              |
| `error.INSTALLMENTS_AMOUNT_OUT_OF_RANGE` | Montant hors de la plage autorisée (100 € à 2 000 €).                                  | Montant hors de 100 € à 2 000 €                                                     |
| `error.INSTALLMENTS_NOT_AVAILABLE`       | Paiement en plusieurs fois indisponible : carte requise, total entre 100 € et 2 000 €. | Plusieurs fois sans carte ou hors montant                                           |
| `error.INVALID_CARD`                     | Numéro refusé. Utilisez une carte de test documentée (4242 4242 4242 4242).            | Carte absente de la liste de test                                                   |
| `error.RETURN_INVALID_LINES`             | Sélectionnez au moins un article et une quantité valide.                               | Aucun article, ou quantité trop grande                                              |
| `error.RETURN_NOT_ALLOWED`               | Cette commande ne peut plus être retournée.                                            | Commande non livrée ou délai dépassé                                                |
| `error.ACCOUNT_TEMPORARILY_LOCKED`       | Trop de tentatives. Réessayez dans 15 minutes.                                         | Tentative pendant les 15 minutes de blocage                                         |
| `error.INTERNAL_ERROR`                   | Une erreur inattendue est survenue. Réessayez plus tard.                               | Erreur imprévue, sans détail technique                                              |
| `error.PAYMENT_PROVIDER_ERROR`           | Erreur technique du prestataire de paiement. Réessayez dans un instant.                | Carte 4000 0000 0000 0119                                                           |
| `error.INJECTED_FAILURE`                 | Panne simulée par la barre d'outils QA.                                                | Panne demandée par la barre QA, sans appel                                          |
| `error.NETWORK_ERROR`                    | Le back-end ne répond pas. Vérifiez votre connexion ou rechargez la page.              | Back-end injoignable                                                                |
| `error.PAYLOAD_TOO_LARGE`                | Requête trop volumineuse.                                                              | Corps de plus de 100 Ko                                                             |
| `error.RATE_LIMITED`                     | Trop de requêtes. Patientez une minute.                                                | Plus de 600 requêtes par minute, ou de 10 connexions par minute                     |

### 8.2 Autres messages, états vides et confirmations

| Clé                                | Texte                                                                            | Condition d'affichage                          |
| ---------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------- |
| `cart.invalidQuantity`             | Saisissez une quantité entière entre 0 et 20.                                    | Quantité décimale, négative ou au-dessus de 20 |
| `cart.notEnoughStock`              | Stock insuffisant pour {name}.                                                   | Ajout au-dessus du stock ou de 20 unités       |
| `checkout.missing`                 | Complétez tous les champs obligatoires. {fields}                                 | Étape Adresse incomplète                       |
| `checkout.totalUpdated`            | Le total a été recalculé. Vérifiez-le, puis validez la commande.                 | Total absent au moment de commander            |
| `compare.full`                     | Vous pouvez comparer {max} produits au maximum.                                  | Quatrième produit                              |
| `wishlist.signIn`                  | Connectez-vous pour enregistrer des favoris.                                     | Visiteur qui clique sur ♡                      |
| `product.alertLogin`               | Connectez-vous pour être prévenu(e) du retour en stock.                          | Visiteur sur un produit en rupture             |
| `checkout.installmentsUnavailable` | Paiement en 3 ou 4 fois disponible de 100 € à 2 000 €.                           | Total hors de 100 € à 2 000 €                  |
| `returns.reason.DEADLINE_PASSED`   | Le délai de rétractation de 14 jours est dépassé (date limite : {deadline}).     | Simulation de retour après 14 jours            |
| `returns.reason.NOT_DELIVERED`     | Le retour sera possible après la livraison.                                      | Simulation de retour avant la livraison        |
| `catalog.emptyTitle`               | Aucun produit trouvé                                                             | Aucun résultat                                 |
| `cart.emptyTitle`                  | Votre panier est vide                                                            | Panier vide                                    |
| `wishlist.emptyTitle`              | Aucun favori                                                                     | Aucun favori                                   |
| `compare.emptyTitle`               | Aucun produit à comparer                                                         | Aucun produit à comparer                       |
| `orders.emptyTitle`                | Aucune commande                                                                  | Aucune commande                                |
| `loyalty.empty`                    | Aucun mouvement pour le moment.                                                  | Aucun mouvement de points                      |
| `product.noReviews`                | Pas encore d'avis.                                                               | Produit sans avis client                       |
| `admin.noData`                     | Aucune vente sur la période.                                                     | Période sans vente                             |
| `admin.noOrders`                   | Aucune commande.                                                                 | Aucune commande dans la boutique               |
| `admin.noReorder`                  | Aucun produit à réapprovisionner.                                                | Rien à recommander                             |
| `notFound.title`                   | Page introuvable                                                                 | Adresse inconnue                               |
| `forbidden.title`                  | Accès refusé                                                                     | Client sur l'administration                    |
| `app.bootErrorTitle`               | L'application n'a pas pu démarrer                                                | Démarrage impossible                           |
| `cart.added`                       | {name} ajouté au panier.                                                         | Produit ajouté                                 |
| `cart.couponApplied`               | Code {code} appliqué.                                                            | Code accepté                                   |
| `wishlist.saved`                   | Ajouté aux favoris.                                                              | Favori ajouté                                  |
| `wishlist.removed`                 | Retiré des favoris.                                                              | Favori retiré                                  |
| `product.reviewPosted`             | Merci pour votre avis.                                                           | Avis publié                                    |
| `product.alertSaved`               | Alerte enregistrée.                                                              | Alerte créée                                   |
| `product.reviewUpdated`            | Avis modifié.                                                                    | Avis modifié                                   |
| `product.reviewDeleted`            | Avis supprimé.                                                                   | Avis supprimé                                  |
| `orders.reordered`                 | Articles ajoutés au panier, au prix du jour.                                     | Commande reprise dans le panier                |
| `orders.reorderMissing`            | Non ajouté : {names} (stock insuffisant, produit retiré ou limite de 20 unités). | Article indisponible                           |
| `orders.reorderReduced`            | Quantité réduite : {names}.                                                      | Stock inférieur à la quantité                  |
| `emails.emptyTitle`                | Aucun e-mail                                                                     | Aucun e-mail simulé                            |
| `confirmation.message`             | Commande {id} confirmée.                                                         | Commande créée                                 |
| `orders.cancelled`                 | Commande {id} annulée.                                                           | Commande annulée                               |
| `returns.done`                     | Demande de retour enregistrée.                                                   | Retour demandé                                 |
| `login.welcome`                    | Bienvenue {name} !                                                               | Connexion                                      |
| `register.done`                    | Compte créé, vous êtes connecté(e).                                              | Inscription                                    |
| `profile.saved`                    | Profil enregistré.                                                               | Profil modifié                                 |
| `password.saved`                   | Mot de passe modifié.                                                            | Mot de passe changé                            |
| `preferences.saved`                | Préférences enregistrées.                                                        | Préférences modifiées                          |
| `consent.saved`                    | Vos choix ont été enregistrés.                                                   | Choix de cookies                               |
| `myData.consentSaved`              | Consentement mis à jour.                                                         | Choix de newsletter                            |
| `myData.exported`                  | Export téléchargé.                                                               | Export téléchargé                              |
| `myData.deleted`                   | Votre compte a été supprimé.                                                     | Compte supprimé                                |
| `admin.productSaved`               | Produit enregistré.                                                              | Produit modifié                                |
| `admin.statusChanged`              | Statut de la commande {id} modifié.                                              | Statut modifié                                 |
| `admin.purged.done`                | Purge effectuée.                                                                 | Purge terminée                                 |
| `demo.resetDone`                   | Données de démo réinitialisées (scénario {scenario}).                            | Scénario chargé                                |
| `qa.applied`                       | Réglages QA appliqués.                                                           | Réglage QA appliqué                            |

### 8.3 Formats rappelés dans les messages

Ces textes remplacent `{fields}` et s'affichent aussi sous le champ.

| Clé                             | Texte                                                                                     |
| ------------------------------- | ----------------------------------------------------------------------------------------- |
| `invalid.required`              | {field} : champ obligatoire.                                                              |
| `invalid.firstName`             | Prénom : 1 à 60 caractères.                                                               |
| `invalid.lastName`              | Nom : 1 à 60 caractères.                                                                  |
| `invalid.email`                 | E-mail : adresse au format nom@exemple.fr.                                                |
| `invalid.username`              | Identifiant : 3 à 32 caractères (lettres, chiffres, « _ », « . », « - »).                 |
| `invalid.password`              | Mot de passe : 8 caractères minimum, dont une lettre et un chiffre.                       |
| `invalid.confirm`               | Confirmation : saisissez le même mot de passe.                                            |
| `invalid.phone`                 | Téléphone : 6 à 20 chiffres, espaces, points ou tirets.                                   |
| `invalid.address`               | Adresse : 3 à 120 caractères.                                                             |
| `invalid.addressParts`          | Adresse : remplissez l'adresse, la ville, le code postal et le pays, ou aucun des quatre. |
| `invalid.city`                  | Ville : 1 à 60 caractères.                                                                |
| `invalid.zip`                   | Code postal : 3 à 12 lettres, chiffres, espaces ou tirets.                                |
| `invalid.country`               | Pays : choisissez un pays de la liste.                                                    |
| `invalid.comment`               | Commentaire : 3 à 500 caractères.                                                         |
| `invalid.rating`                | Note : de 1 à 5.                                                                          |
| `invalid.reason`                | Motif : 500 caractères au maximum.                                                        |
| `invalid.qty`                   | Quantité : nombre entier de 0 à 20.                                                       |
| `invalid.card`                  | Numéro de carte : 23 caractères au maximum.                                               |
| `invalid.couponCode`            | Code promo : 32 caractères au maximum.                                                    |
| `invalid.loyaltyPointsToRedeem` | Points : nombre entier, 0 ou plus.                                                        |
| `invalid.search`                | Recherche : 100 caractères au maximum.                                                    |
| `invalid.price`                 | Prix : de 0,01 € à 100 000 €.                                                             |
| `invalid.stock`                 | Stock : nombre entier de 0 à 100 000.                                                     |
| `invalid.from`                  | Du : date obligatoire.                                                                    |
| `invalid.to`                    | Au : date obligatoire.                                                                    |
| `invalid.now`                   | Date et heure : format 2026-12-31T23:59:30+01:00.                                         |
| `invalid.newPassword`           | Nouveau mot de passe : 8 caractères minimum, dont une lettre et un chiffre.               |
| `invalid.samePassword`          | Nouveau mot de passe : choisissez un mot de passe différent de l'actuel.                  |
| `invalid.confirmPassword`       | Confirmation : saisissez le même nouveau mot de passe.                                    |

## 9. RGPD

Le responsable de traitement est fictif. Les règles existent pour être testées, voir aussi [rgpd.md](../rgpd.md).

### 9.1 Durées de conservation

| Donnée                 | Durée                                            | Effet                                                     |
| ---------------------- | ------------------------------------------------ | --------------------------------------------------------- |
| Compte inactif         | 1 095 jours (3 × 365) après la dernière activité | Purgé : compte supprimé, commandes détachées (voir EC-34) |
| Commande et facture    | 10 ans                                           | Supprimée                                                 |
| Preuve de consentement | 182 jours + 5 ans                                | Supprimée                                                 |
| Journal technique      | 365 jours                                        | Supprimé                                                  |
| Alerte de stock        | 365 jours                                        | Supprimée                                                 |
| E-mail simulé          | 365 jours                                        | Supprimé                                                  |
| Panier                 | 30 jours                                         | Vidé au chargement de la page                             |
| Choix de cookies       | 182 jours                                        | Redemandé                                                 |
| Devis                  | 15 minutes                                       | Supprimé par la purge                                     |
| Session                | 8 heures                                         | Supprimée par la purge                                    |

### 9.2 Droits de l'utilisateur

| Droit                   | Où l'exercer                      | Règle                       |
| ----------------------- | --------------------------------- | --------------------------- |
| Accès et portabilité    | Mes données, export JSON          | `API-ACC-03`                |
| Rectification           | Profil                            | `API-ACC-01`                |
| Effacement              | Mes données, avec le mot de passe | `API-ACC-04`                |
| Retrait du consentement | Pied de page, Mes données         | `WEB-RGPD-01`, `API-ACC-02` |

Seuls les 4 derniers chiffres d'une carte de test sont gardés (`API-CHK-05`).

## 10. Données de test

### 10.1 Comptes

| Identifiant     | Mot de passe | Particularité                                         |
| --------------- | ------------ | ----------------------------------------------------- |
| `standard_user` | `demo123`    | Client, adresse à Lyon                                |
| `premium_user`  | `demo123`    | Client Argent, 620 points                             |
| `admin_user`    | `admin123`   | Administrateur, sans adresse                          |
| `locked_user`   | `demo123`    | Connexion toujours refusée                            |
| `problem_user`  | `demo123`    | Défauts fonctionnels et visuels                       |
| `glitch_user`   | `demo123`    | Défauts de synchronisation et de robustesse           |
| `error_user`    | `demo123`    | Défauts de gestion des erreurs                        |
| `rounding_user` | `demo123`    | Défauts de calcul                                     |
| `a11y_user`     | `demo123`    | Défauts d'accessibilité                               |
| `i18n_user`     | `demo123`    | Défauts de traduction                                 |
| `dormant_user`  | `demo123`    | Compte inactif, présent dans `rgpd-expired` seulement |

Les comptes à problème contiennent des défauts volontaires. Où chercher : [comptes-de-test.md](../qa/comptes-de-test.md).

### 10.2 Cartes

| Numéro              | Résultat         |
| ------------------- | ---------------- |
| 4242 4242 4242 4242 | Acceptée         |
| 4000 0000 0000 0002 | Refusée          |
| 4000 0000 0000 0069 | Expirée          |
| 4000 0000 0000 0119 | Erreur technique |
| Tout autre numéro   | Refusé           |

### 10.3 Codes promo

| Code        | Effet                                              | Minimum | Fin        |
| ----------- | -------------------------------------------------- | ------- | ---------- |
| `WELCOME10` | −10 % sur les articles                             | Aucun   | 31/12/2099 |
| `SAVE20`    | −20 €                                              | 100 €   | 31/12/2099 |
| `FREESHIP`  | Livraison offerte dans la limite du tarif standard | Aucun   | 31/12/2099 |
| `OLD5`      | Refusé, car expiré                                 | Aucun   | 01/01/2020 |

### 10.4 Tarifs de livraison

| Mode     | France et Monaco                               | UE                                   | Monde                                 |
| -------- | ---------------------------------------------- | ------------------------------------ | ------------------------------------- |
| Standard | 4,90 € + 1 €/kg, 3 à 5 jours ouvrés            | 9,90 € + 2 €/kg, 5 à 8 jours ouvrés  | 19,90 € + 4 €/kg, 8 à 15 jours ouvrés |
| Express  | 12,90 € + 2 €/kg, 1 à 2 jours ouvrés           | 24,90 € + 3 €/kg, 2 à 3 jours ouvrés | 39,90 € + 6 €/kg, 4 à 6 jours ouvrés  |
| Retrait  | Gratuit, le jour même ou le jour ouvré suivant | Indisponible                         | Indisponible                          |

Le premier kilogramme est inclus. L'interface propose la France, la Belgique, l'Allemagne, l'Espagne, l'Italie, le Luxembourg, Monaco, la Suisse, le Royaume-Uni, les États-Unis et le Canada. L'API accepte tout code de pays à 2 lettres.

### 10.5 Produits

| ID  | Produit               | Prix TTC | Prix de référence | Stock | Poids   | Utile pour                                        |
| --- | --------------------- | -------- | ----------------- | ----- | ------- | ------------------------------------------------- |
| 1   | Wireless Headphones   | 79,99 €  | 99,99 €           | 25    | 300 g   | Promotion, produit de l'exemple de calcul         |
| 2   | Smart Speaker         | 59,99 €  | —                 | 12    | 900 g   | Dépasse seul le seuil de livraison offerte        |
| 3   | 4K Action Camera      | 129,99 € | 149,99 €          | 3     | 250 g   | Stock de 3, paiement en plusieurs fois            |
| 4   | USB-C Hub             | 34,99 €  | —                 | 40    | 120 g   | —                                                 |
| 5   | Leather Wallet        | 29,99 €  | 39,99 €           | 18    | 150 g   | —                                                 |
| 6   | Phone Stand           | 14,99 €  | —                 | 60    | 200 g   | —                                                 |
| 7   | Ceramic Lamp          | 45,99 €  | —                 | 9     | 1800 g  | —                                                 |
| 8   | Throw Blanket         | 39,99 €  | 49,99 €           | 22    | 1200 g  | —                                                 |
| 9   | Aroma Diffuser        | 27,99 €  | —                 | 0     | 600 g   | En rupture : alerte de stock                      |
| 10  | Mechanical Keyboard   | 89,99 €  | —                 | 15    | 1100 g  | —                                                 |
| 11  | Gaming Mouse          | 49,99 €  | 59,99 €           | 30    | 150 g   | 1 centime sous la livraison offerte               |
| 12  | Controller Pro        | 59,99 €  | —                 | 7     | 400 g   | Stock de 7, « En stock »                          |
| 13  | Ergonomic Chair       | 199,99 € | 249,99 €          | 5     | 15000 g | 15 kg : supplément de poids, « Stock faible »     |
| 14  | Desk Organizer        | 19,99 €  | —                 | 45    | 700 g   | —                                                 |
| 15  | Camping Tent          | 149,99 € | —                 | 8     | 4200 g  | 4,2 kg, 149,99 €                                  |
| 16  | Insulated Bottle      | 24,99 €  | —                 | 70    | 450 g   | —                                                 |
| 17  | Practical QA Handbook | 24,90 €  | —                 | 35    | 400 g   | Livre : TVA à 5,5 %                               |
| 18  | Automation Patterns   | 32,90 €  | —                 | 20    | 550 g   | Livre : TVA à 5,5 %, premier écran de la boutique |

### 10.6 Scénarios

| Scénario        | Contenu                                                                                                                      |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `default`       | 18 produits, aucun achat                                                                                                     |
| `empty-catalog` | Aucun produit                                                                                                                |
| `low-stock`     | Stocks de 0 à 3, selon le reste de la division de l'ID par 4                                                                 |
| `order-history` | 6 commandes de `standard_user`, de `ORD-HIST-0001` à `ORD-HIST-0006`, dont une livrée il y a 13 jours et une il y a 15 jours |
| `loyalty-gold`  | `standard_user` avec 1 600 points, niveau Or                                                                                 |
| `rgpd-expired`  | Un compte inactif, une commande, une preuve, un journal et une alerte à purger                                               |

Charger un scénario ferme les sessions et vide le panier. L'horloge et la graine sont gardées.

## 11. Exigences non fonctionnelles visibles

| ID                | Règle                                                                                                                                                  | Source                            | Preuve            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- | ----------------- |
| `WEB-CONTRACT-01` | Chaque sélecteur déclaré est affiché par au moins une vue, et axe-core ne trouve pas d'erreur sérieuse dans l'environnement de test, contrastes exclus | `tests/ui/contract-a11y.test.js`  | [Vérifié]         |
| `WEB-CONTRACT-02` | Les 25 sélecteurs de la v1 sont conservés                                                                                                              | `src/ui/testids.js`, `V1_TESTIDS` | [Vérifié]         |
| `RG-PREF-02`      | Le focus clavier est visible                                                                                                                           | `src/styles/main.css`             | [Vérifié]         |
| `WEB-NAV-02`      | Le lien « Aller au contenu » place le focus sur le contenu, sans changer de page                                                                       | `src/ui/app.js`, `onClick`        | [Vérifié]         |
| `RG-PREF-03`      | À 390 px de large, aucune des vues contrôlées ne défile horizontalement (exception à 320 px : EC-26)                                                   | `src/styles/main.css`             | [Vérifié]         |
| `RG-PREF-04`      | Les animations sont réduites si le système le demande                                                                                                  | `src/styles/main.css`             | [Lu dans le code] |
| `RG-PREF-05`      | Sans JavaScript, la page affiche « JavaScript est nécessaire pour utiliser cette application de démonstration. »                                       | `index.html`                      | [Lu dans le code] |

Vues contrôlées à 390 et 320 px : boutique, fiche, panier, administration, commandes, politique, profil, mes données et commande.

Le niveau WCAG 2.2 AA annoncé par le README n'est pas établi : l'écart EC-14 s'y oppose, et aucun lecteur d'écran réel n'a été essayé.

```gherkin
# CA-PREF-03 (RG-PREF-03)
Étant donné un écran de 390 px de large
Quand j'ouvre la boutique, le panier et la commande
Alors aucun défilement horizontal n'apparaît

# CA-PREF-04 (WEB-NAV-02)
Étant donné la page Panier
Quand j'active « Aller au contenu » au clavier
Alors le focus est sur le contenu et la page Panier reste affichée
```
