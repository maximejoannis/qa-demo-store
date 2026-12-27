# Spécifications techniques : QA Demo Store

| Élément                  | Valeur                 |
| ------------------------ | ---------------------- |
| Version de l'application | 2.1.0                  |
| Commit analysé           | `de8becc` (18/10/2026) |
| Date                     | 27/12/2026             |
| Statut                   | Brouillon à valider    |

> Les règles métier sont dans [regles-metier.md](regles-metier.md) et [SPECIFICATIONS_FONCTIONNELLES.md](SPECIFICATIONS_FONCTIONNELLES.md), les écarts (`EC-nn`) dans [ECARTS_ET_QUESTIONS.md](ECARTS_ET_QUESTIONS.md).
>
> Sans précision, une exigence vaut pour les deux modes : dans la page et avec l'API Node.

**Sommaire**

- [1. Vue d'ensemble](#1-vue-densemble)
- [2. Architecture](#2-architecture)
- [3. Flux principaux](#3-flux-principaux)
  - [3.1 Calculer un devis](#31-calculer-un-devis)
  - [3.2 Commander](#32-commander)
  - [3.3 Se connecter](#33-se-connecter)
  - [3.4 Retourner puis rembourser](#34-retourner-puis-rembourser)
  - [3.5 Purger](#35-purger)
- [4. Contrats d'API](#4-contrats-dapi)
- [5. Codes d'erreur](#5-codes-derreur)
- [6. Moteur de calcul](#6-moteur-de-calcul)
  - [6.1 Ordre des opérations d'un devis](#61-ordre-des-opérations-dun-devis)
  - [6.2 Exemple suivi](#62-exemple-suivi)
  - [6.3 Constantes de `DEFAULT_RULES`](#63-constantes-de-default_rules)
- [7. Modèle de données](#7-modèle-de-données)
- [8. État, navigation et URL](#8-état-navigation-et-url)
- [9. Persistance](#9-persistance)
- [10. Différences entre les deux modes](#10-différences-entre-les-deux-modes)
- [11. Sécurité](#11-sécurité)
- [12. Outils QA](#12-outils-qa)
- [13. Accessibilité et internationalisation](#13-accessibilité-et-internationalisation)
- [14. Testabilité](#14-testabilité)
- [15. Qualité, CI/CD et exploitation](#15-qualité-cicd-et-exploitation)
- [16. Décisions d'architecture](#16-décisions-darchitecture)

**Marqueurs de preuve**

| Marqueur            | Sens                                                                   |
| ------------------- | ---------------------------------------------------------------------- |
| `[Vérifié]`         | Observé par un test du dépôt ou par une exécution pendant la rédaction |
| `[Lu dans le code]` | Lu dans le code, non exécuté                                           |
| `[À confirmer]`     | Non établi, repris dans le fichier des écarts                          |

## 1. Vue d'ensemble

Application monopage en HTML, CSS et JavaScript, construite avec Vite, **sans framework ni dépendance d'exécution**. Le même back-end tourne dans la page ou dans une API Node.

```mermaid
flowchart LR
  UI["Interface : src/ui"] --> Client["Client API : src/client"]
  Client -->|dans la page| Local["src/backend/local-backend.js"]
  Client -->|HTTP| Node["server/app.js, port 3000"]
  Local --> API["Routes /api/v1 : src/backend"]
  Node --> API
  API --> Engine["Calculs : src/engine"]
  Local --> LS[("localStorage")]
  Node --> DB[("data/db.json")]
```

| ID            | Exigence                                                                                                   | Source                                | Preuve    |
| ------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------- | --------- |
| `ET-ARCHI-01` | Aucune dépendance d'exécution : `package.json` ne contient que des `devDependencies`                       | `package.json`                        | [Vérifié] |
| `ET-ARCHI-02` | Le site publié n'appelle aucun service externe                                                             | `index.html`, Content-Security-Policy | [Vérifié] |
| `ET-ARCHI-03` | Les deux modes utilisent le même code de routes. 9 tests de contrat `PARITY` s'exécutent sur 3 adaptateurs | `tests/contract/suite.js`             | [Vérifié] |

## 2. Architecture

| Module        | Rôle                                                                              |
| ------------- | --------------------------------------------------------------------------------- |
| `src/engine`  | Calculs purs, en centimes entiers. Ne connaît ni le réseau, ni le stockage        |
| `src/backend` | Routes, validation, droits, données de démo, e-mails simulés, défauts volontaires |
| `src/client`  | Seule porte d'entrée de l'interface vers le back-end. Injecte latence et pannes   |
| `src/ui`      | Vues, routeur par `#`, rendu neutralisé par défaut, sélecteurs de test            |
| `src/i18n`    | Textes français et anglais, formats de dates et de montants                       |
| `server`      | Serveur HTTP `node:http` et ses protections                                       |
| `scripts`     | Génération de l'OpenAPI, de la liste des sélecteurs et de la traçabilité          |

| ID            | Exigence                                                                                                                     | Source                         | Preuve            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------- |
| `ET-ARCHI-04` | Le code métier utilise l'horloge injectée. ESLint refuse `new Date()` sans argument et `Date.now()` hors des points d'entrée | `eslint.config.js`             | [Vérifié]         |
| `ET-ARCHI-05` | Aucune règle automatique ne contrôle le sens des imports entre couches                                                       | `eslint.config.js`             | [Lu dans le code] |
| `ET-ARCHI-06` | `innerHTML` est réservé à la fonction `mount`. ESLint `no-unsanitized` contrôle les autres usages                            | `src/ui/core/html.js`, `mount` | [Vérifié]         |
| `ET-ARCHI-07` | L'interface reçoit ses dépendances (stockage, adresse, impression, identifiants), donc elle se teste dans jsdom              | `src/ui/app.js`, `App`         | [Vérifié]         |

**Démarrage**

```mermaid
sequenceDiagram
  participant M as main.js
  participant L as Back-end local
  participant A as App
  M->>M: message de chargement
  M->>L: ouvre le stockage, crée les données si besoin
  M->>A: new App
  A->>L: horloge et graine de l'URL
  A->>L: GET /meta et GET /auth/me
  A->>A: panier, consentement
  A->>A: affiche la vue de l'adresse
  Note over M: une erreur affiche l'écran de reprise
```

## 3. Flux principaux

### 3.1 Calculer un devis

```mermaid
sequenceDiagram
  participant U as Interface
  participant B as POST /quotes
  participant E as Moteur
  U->>B: produits, quantités, code, livraison, pays, points
  B->>B: valide, relit produits et points
  B->>E: computeQuote
  E-->>B: total ou erreur
  B-->>U: quoteId, expiresAt, détail
```

### 3.2 Commander

```mermaid
sequenceDiagram
  participant U as Interface
  participant B as POST /orders
  U->>B: quoteId affiché, paiement, adresse, Idempotency-Key
  alt clé déjà utilisée par ce client
    B-->>U: 200, commande existante
  else
    B->>B: devis valable ? recalcul, total identique ?
    B->>B: échéancier possible ? paiement simulé
    B->>B: stock, facture, points, commande
    B-->>U: 201, commande
  end
  opt devis expiré ou total différent
    B-->>U: 409
    U->>U: nouveau devis, à valider
  end
```

L'interface crée une `Idempotency-Key` par devis affiché. Un double envoi porte donc la même clé.

### 3.3 Se connecter

```mermaid
sequenceDiagram
  participant U as Interface
  participant B as POST /auth/login
  U->>B: identifiant, mot de passe
  alt blocage en cours
    B-->>U: 423
  else mauvais mot de passe
    B->>B: compte l'échec, bloque 15 min au 5e
    B-->>U: 401, essais restants
  else compte verrouillé
    B-->>U: 403
  else
    B->>B: remet le compteur à 0, ouvre une session de 8 h
    B-->>U: 200
  end
```

### 3.4 Retourner puis rembourser

```mermaid
sequenceDiagram
  participant C as Client
  participant B as API
  participant D as Administrateur
  C->>B: POST /returns/quote
  B-->>C: montant, date limite
  C->>B: POST /returns
  B->>B: statut ReturnRequested
  D->>B: PATCH statut Refunded
  B->>B: stock, montant remboursé, points retirés
```

### 3.5 Purger

```mermaid
sequenceDiagram
  participant D as Administrateur
  participant B as POST /admin/privacy/purge
  participant E as Moteur
  D->>B: lance
  B->>E: retentionPlan
  E-->>B: éléments échus
  B->>B: supprime, détache les commandes
  B->>B: supprime devis et sessions expirés, clés sans client
  B-->>D: compteurs
```

## 4. Contrats d'API

Préfixe `/api/v1`. Schémas complets : [openapi.json](../../public/openapi.json). Montants en centimes TTC. Chaque route avec un corps ou des paramètres peut aussi renvoyer `VALIDATION_ERROR`, et chaque route protégée `AUTH_REQUIRED` ou `FORBIDDEN`.

| ID          | Opération                           | Rôle             | Corps ou paramètres                                                                                             | Réponse                                                     | Erreurs propres                                                                                                            |
| ----------- | ----------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `ET-API-01` | `GET /health`                       | Tous             | —                                                                                                               | 200 : `status`                                              | —                                                                                                                          |
| `ET-API-02` | `GET /meta`                         | Tous             | —                                                                                                               | 200 : Mode, horloge, scénario, versions                     | —                                                                                                                          |
| `ET-API-03` | `POST /demo/reset`                  | Tous (mode démo) | `scenario` (défaut `default`)                                                                                   | 200 : `scenario`                                            | —                                                                                                                          |
| `ET-API-04` | `POST /demo/clock`                  | Tous (mode démo) | `now` : ISO 8601 avec fuseau                                                                                    | 200 : `now`, `clockFrozen`                                  | —                                                                                                                          |
| `ET-API-05` | `DELETE /demo/clock`                | Tous (mode démo) | —                                                                                                               | 200 : `now`, `clockFrozen`                                  | —                                                                                                                          |
| `ET-API-06` | `POST /demo/ids`                    | Tous (mode démo) | `seed` : 0 à 1 000 000, ou `null`                                                                               | 200 : `deterministicIds`                                    | —                                                                                                                          |
| `ET-API-07` | `POST /auth/login`                  | Tous             | `username`, `password`                                                                                          | 200 : `user`                                                | `INVALID_CREDENTIALS`, `ACCOUNT_LOCKED`, `ACCOUNT_TEMPORARILY_LOCKED`, `RATE_LIMITED`                                      |
| `ET-API-08` | `POST /auth/logout`                 | Tous             | —                                                                                                               | 204 : Vide                                                  | —                                                                                                                          |
| `ET-API-09` | `GET /auth/me`                      | Tous             | —                                                                                                               | 200 : `user` ou `null`                                      | —                                                                                                                          |
| `ET-API-10` | `POST /auth/register`               | Tous             | `firstName`, `lastName`, `email`, `username`, `password`, `confirm`, `terms`, `newsletter`                      | 201 : `user`                                                | `USERNAME_TAKEN`, `EMAIL_TAKEN`                                                                                            |
| `ET-API-11` | `GET /products`                     | Tous             | `search`, `category`, `min`, `max`, `inStock`, `minRating`, `sort`, `page`, `perPage`                           | 200 : `items`, `page`, `totalPages`, `total`, `categories`  | —                                                                                                                          |
| `ET-API-12` | `GET /products/:id`                 | Tous             | —                                                                                                               | 200 : `product`, `reviews`, `stockAlert`                    | `PRODUCT_NOT_FOUND`                                                                                                        |
| `ET-API-13` | `POST /products/:id/reviews`        | Client           | `rating`, `comment`                                                                                             | 201 : Avis                                                  | `PRODUCT_NOT_FOUND`, `ALREADY_REVIEWED`                                                                                    |
| `ET-API-14` | `POST /products/:id/stock-alerts`   | Client           | `consent: true`                                                                                                 | 201 : `productId`, `subscribed`                             | `PRODUCT_NOT_FOUND`, `PRODUCT_IN_STOCK`, `ALERT_EXISTS`                                                                    |
| `ET-API-15` | `GET /me/wishlist`                  | Client           | —                                                                                                               | 200 : `items`                                               | —                                                                                                                          |
| `ET-API-16` | `POST /me/wishlist/:id/toggle`      | Client           | —                                                                                                               | 200 : `productId`, `saved`                                  | `PRODUCT_NOT_FOUND`                                                                                                        |
| `ET-API-17` | `POST /quotes`                      | Tous             | `lines[{productId, qty}]`, `couponCode`, `shippingMethod`, `destination{country, zip}`, `loyaltyPointsToRedeem` | 200 : `quoteId`, `expiresAt`, devis                         | `PRODUCT_NOT_FOUND`, `AUTH_REQUIRED` (points sans compte), erreurs de panier, de code, de livraison et de points           |
| `ET-API-18` | `POST /orders`                      | Client           | `quoteId`, `payment{method, card}`, `shippingAddress`, `installments` ; en-tête `Idempotency-Key`               | 201 : Commande                                              | `IDEMPOTENCY_KEY_REQUIRED`, erreurs `QUOTE_*`, `PRICE_CHANGED`, `INSTALLMENTS_NOT_AVAILABLE`, erreurs de carte et de devis |
| `ET-API-19` | `POST /installments/simulate`       | Tous             | `total`, `count`                                                                                                | 200 : Échéancier                                            | `INSTALLMENTS_AMOUNT_OUT_OF_RANGE`                                                                                         |
| `ET-API-20` | `GET /orders`                       | Client           | —                                                                                                               | 200 : `items`                                               | —                                                                                                                          |
| `ET-API-21` | `GET /orders/:id`                   | Client           | —                                                                                                               | 200 : Commande                                              | `ORDER_NOT_FOUND`                                                                                                          |
| `ET-API-22` | `POST /orders/:id/cancel`           | Client           | —                                                                                                               | 200 : Commande                                              | `ORDER_NOT_FOUND`, `INVALID_TRANSITION`                                                                                    |
| `ET-API-23` | `GET /orders/:id/invoice`           | Client           | —                                                                                                               | 200 : `seller`, `issuedAt`, `order`                         | `ORDER_NOT_FOUND`                                                                                                          |
| `ET-API-24` | `POST /returns/quote`               | Client           | `orderId`, `lines[{productId, qty}]`                                                                            | 200 : Éligibilité, montants, date limite                    | `ORDER_NOT_FOUND`, `RETURN_INVALID_LINES`                                                                                  |
| `ET-API-25` | `POST /returns`                     | Client           | `orderId`, `lines`, `reason`                                                                                    | 201 : Commande                                              | `ORDER_NOT_FOUND`, `RETURN_INVALID_LINES`, `RETURN_NOT_ALLOWED`                                                            |
| `ET-API-26` | `GET /me/profile`                   | Client           | —                                                                                                               | 200 : Profil                                                | —                                                                                                                          |
| `ET-API-27` | `PUT /me/profile`                   | Client           | `firstName`, `lastName`, `email`, `phone`, `address`, `city`, `zip`, `country`                                  | 200 : Profil                                                | `EMAIL_TAKEN`                                                                                                              |
| `ET-API-28` | `GET /me/loyalty`                   | Client           | —                                                                                                               | 200 : `balance`, `tier`, `rollingPoints`, `next`, `history` | —                                                                                                                          |
| `ET-API-29` | `GET /me/consents`                  | Client           | —                                                                                                               | 200 : `newsletter`                                          | —                                                                                                                          |
| `ET-API-30` | `PUT /me/consents`                  | Client           | `newsletter`                                                                                                    | 200 : `newsletter`                                          | —                                                                                                                          |
| `ET-API-31` | `POST /consents`                    | Tous             | `visitorId`, `choices{analytics, personalization}`, `policyVersion`                                             | 201 : `id`, `date`, `policyVersion`                         | —                                                                                                                          |
| `ET-API-32` | `GET /me/export`                    | Client           | —                                                                                                               | 200 : Fichier d'export                                      | —                                                                                                                          |
| `ET-API-33` | `DELETE /me`                        | Client           | `password`                                                                                                      | 204 : Vide                                                  | `INVALID_CREDENTIALS`                                                                                                      |
| `ET-API-34` | `GET /admin/products`               | Administrateur   | —                                                                                                               | 200 : `items`                                               | —                                                                                                                          |
| `ET-API-35` | `PATCH /admin/products/:id`         | Administrateur   | `price`, `stock`, `active` : au moins un                                                                        | 200 : Produit                                               | `PRODUCT_NOT_FOUND`                                                                                                        |
| `ET-API-36` | `GET /admin/orders`                 | Administrateur   | —                                                                                                               | 200 : `items`                                               | —                                                                                                                          |
| `ET-API-37` | `PATCH /admin/orders/:id/status`    | Administrateur   | `status`                                                                                                        | 200 : Commande                                              | `ORDER_NOT_FOUND`, `INVALID_TRANSITION`, `NO_RETURN_REQUEST`                                                               |
| `ET-API-38` | `GET /admin/kpis`                   | Administrateur   | `from`, `to` : AAAA-MM-JJ                                                                                       | 200 : Indicateurs                                           | `INVALID_PERIOD`                                                                                                           |
| `ET-API-39` | `GET /admin/inventory/reorder`      | Administrateur   | —                                                                                                               | 200 : `items`                                               | —                                                                                                                          |
| `ET-API-40` | `POST /admin/privacy/purge`         | Administrateur   | —                                                                                                               | 200 : Compteurs                                             | —                                                                                                                          |
| `ET-API-43` | `PUT /products/:id/reviews/mine`    | Client           | `rating`, `comment`                                                                                             | 200 : Avis                                                  | `PRODUCT_NOT_FOUND`, `REVIEW_NOT_FOUND`                                                                                    |
| `ET-API-44` | `DELETE /products/:id/reviews/mine` | Client           | —                                                                                                               | 204 : Vide                                                  | `PRODUCT_NOT_FOUND`, `REVIEW_NOT_FOUND`                                                                                    |
| `ET-API-45` | `PUT /me/password`                  | Client           | `currentPassword`, `newPassword`, `confirmPassword`                                                             | 204 : Vide                                                  | `INVALID_CREDENTIALS`, `ACCOUNT_TEMPORARILY_LOCKED`                                                                        |
| `ET-API-46` | `GET /me/emails`                    | Client           | —                                                                                                               | 200 : `items[{id, to, template, data, date}]`               | —                                                                                                                          |

Preuve : [Vérifié] par `tests/backend/` et `tests/contract/`.

| ID           | Exigence                                                            | Source                              | Preuve    |
| ------------ | ------------------------------------------------------------------- | ----------------------------------- | --------- |
| `API-VAL-01` | Les textes sont nettoyés, bornés et contrôlés par motif             | `src/backend/validate.js`, `string` | [Vérifié] |
| `API-VAL-02` | Nombres, booléens, listes et dates sont contrôlés                   | `src/backend/validate.js`, `number` | [Vérifié] |
| `API-VAL-03` | Toutes les erreurs sont renvoyées ensemble, avec le chemin du champ | `src/backend/validate.js`, `object` | [Vérifié] |

## 5. Codes d'erreur

Format `application/problem+json` : `type`, `title`, `status`, `code`, et selon le cas `details` ou `errors[{path, message}]`. Les textes affichés sont dans la [section 8 des spécifications fonctionnelles](SPECIFICATIONS_FONCTIONNELLES.md#8-catalogue-des-messages).

| Code                               | HTTP   | Déclencheur                                                                         | Origine |
| ---------------------------------- | ------ | ----------------------------------------------------------------------------------- | ------- |
| `VALIDATION_ERROR`                 | 400    | Champ absent, invalide ou inconnu                                                   | API     |
| `BAD_REQUEST`                      | 400    | Corps JSON illisible, adresse mal encodée                                           | API     |
| `INVALID_PERIOD`                   | 400    | Date de début après la date de fin                                                  | API     |
| `IDEMPOTENCY_KEY_REQUIRED`         | 400    | En-tête `Idempotency-Key` absent ou invalide (8 à 80 lettres, chiffres, `_` ou `-`) | API     |
| `INVALID_LINES`                    | 400    | Panier vide, trop long ou avec un doublon                                           | Moteur  |
| `INVALID_QUANTITY`                 | 400    | Quantité hors de 1 à 20                                                             | Moteur  |
| `INVALID_AMOUNT`                   | 400    | Montant négatif ou non entier                                                       | Moteur  |
| `INVALID_DATE`                     | 400    | Date impossible                                                                     | Moteur  |
| `UNKNOWN_SHIPPING_METHOD`          | 400    | Mode de livraison inconnu                                                           | Moteur  |
| `AUTH_REQUIRED`                    | 401    | Route réservée aux clients, ou points utilisés sans compte                          | API     |
| `INVALID_CREDENTIALS`              | 401    | Identifiant ou mot de passe faux                                                    | API     |
| `CARD_DECLINED`                    | 402    | Carte 4000 0000 0000 0002                                                           | API     |
| `CARD_EXPIRED`                     | 402    | Carte 4000 0000 0000 0069                                                           | API     |
| `FORBIDDEN`                        | 403    | Route réservée aux administrateurs                                                  | API     |
| `ACCOUNT_LOCKED`                   | 403    | `locked_user` avec le bon mot de passe                                              | API     |
| `NOT_FOUND`                        | 404    | Route inconnue, ou route de démo hors mode démo                                     | API     |
| `PRODUCT_NOT_FOUND`                | 404    | Produit inconnu, ou désactivé pour un client                                        | API     |
| `REVIEW_NOT_FOUND`                 | 404    | Aucun avis du client sur ce produit                                                 | API     |
| `ORDER_NOT_FOUND`                  | 404    | Commande inconnue ou d'un autre client                                              | API     |
| `QUOTE_NOT_FOUND`                  | 404    | Devis inconnu ou d'un autre client                                                  | API     |
| `METHOD_NOT_ALLOWED`               | 405    | Méthode HTTP non prévue. L'en-tête `Allow` liste les méthodes                       | API     |
| `USERNAME_TAKEN`                   | 409    | Identifiant déjà pris                                                               | API     |
| `EMAIL_TAKEN`                      | 409    | E-mail déjà pris                                                                    | API     |
| `ALREADY_REVIEWED`                 | 409    | Second avis sur un produit                                                          | API     |
| `ALERT_EXISTS`                     | 409    | Alerte déjà active                                                                  | API     |
| `PRODUCT_IN_STOCK`                 | 409    | Alerte sur un produit en stock                                                      | API     |
| `OUT_OF_STOCK`                     | 409    | Quantité au-dessus du stock                                                         | Moteur  |
| `PRODUCT_UNAVAILABLE`              | 409    | Produit désactivé dans le panier                                                    | Moteur  |
| `QUOTE_ALREADY_USED`               | 409    | Devis déjà transformé en commande                                                   | API     |
| `QUOTE_EXPIRED`                    | 409    | Devis de 15 minutes ou plus                                                         | API     |
| `PRICE_CHANGED`                    | 409    | Total recalculé différent du devis                                                  | API     |
| `INVALID_TRANSITION`               | 409    | Changement de statut interdit                                                       | Moteur  |
| `NO_RETURN_REQUEST`                | 409    | Remboursement sans demande de retour                                                | API     |
| `UNKNOWN_COUPON`                   | 422    | Code promo inconnu                                                                  | Moteur  |
| `COUPON_EXPIRED`                   | 422    | Code promo expiré                                                                   | Moteur  |
| `COUPON_MINIMUM_NOT_MET`           | 422    | Minimum d'achat non atteint                                                         | Moteur  |
| `SHIPPING_NOT_AVAILABLE`           | 422    | Mode indisponible pour la zone                                                      | Moteur  |
| `LOYALTY_INVALID_POINTS`           | 422    | Points qui ne sont pas un multiple de 100                                           | Moteur  |
| `LOYALTY_INSUFFICIENT_BALANCE`     | 422    | Points au-dessus du solde                                                           | Moteur  |
| `LOYALTY_REDEEM_TOO_HIGH`          | 422    | Remise au-dessus de 30 % des articles                                               | Moteur  |
| `INSTALLMENTS_INVALID_COUNT`       | 422    | Nombre d'échéances différent de 3 ou 4                                              | Moteur  |
| `INSTALLMENTS_AMOUNT_OUT_OF_RANGE` | 422    | Montant hors de 100 € à 2 000 €                                                     | Moteur  |
| `INSTALLMENTS_NOT_AVAILABLE`       | 422    | Plusieurs fois sans carte ou hors montant                                           | API     |
| `INVALID_CARD`                     | 422    | Carte absente de la liste de test                                                   | API     |
| `RETURN_INVALID_LINES`             | 422    | Aucun article, ou quantité trop grande                                              | Moteur  |
| `RETURN_NOT_ALLOWED`               | 422    | Commande non livrée ou délai dépassé                                                | API     |
| `ACCOUNT_TEMPORARILY_LOCKED`       | 423    | Tentative pendant les 15 minutes de blocage                                         | API     |
| `INTERNAL_ERROR`                   | 500    | Erreur imprévue, sans détail technique                                              | API     |
| `PAYMENT_PROVIDER_ERROR`           | 502    | Carte 4000 0000 0000 0119                                                           | API     |
| `INJECTED_FAILURE`                 | Choisi | Panne demandée par la barre QA, sans appel                                          | Client  |
| `NETWORK_ERROR`                    | 0      | Back-end injoignable                                                                | Client  |
| `ORIGIN_NOT_ALLOWED`               | 403    | Origine absente de la liste autorisée                                               | Serveur |
| `CSRF_HEADER_MISSING`              | 403    | Écriture sans `X-Requested-With: qads`                                              | Serveur |
| `PAYLOAD_TOO_LARGE`                | 413    | Corps de plus de 100 Ko                                                             | Serveur |
| `UNSUPPORTED_MEDIA_TYPE`           | 415    | Corps qui n'est pas du JSON                                                         | Serveur |
| `RATE_LIMITED`                     | 429    | Plus de 600 requêtes par minute, ou de 10 connexions par minute                     | Serveur |

Les motifs `NOT_DELIVERED` et `DEADLINE_PASSED` accompagnent `RETURN_NOT_ALLOWED` et la simulation de retour.

| ID          | Exigence                                                                                                  | Source                                | Preuve    |
| ----------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------- | --------- |
| `ET-API-41` | Une erreur imprévue renvoie `INTERNAL_ERROR` sans détail. Le serveur Node continue de répondre (`SEC-10`) | `src/backend/errors.js`, `toProblem`  | [Vérifié] |
| `ET-API-42` | Une erreur annule toute la transaction, sauf le compteur d'échecs de mot de passe                         | `src/backend/store.js`, `transaction` | [Vérifié] |

## 6. Moteur de calcul

### 6.1 Ordre des opérations d'un devis

1. Contrôler les lignes (`ENG-QUOTE-01`).
2. Prendre le prix en vigueur de chaque produit (`ENG-CAT-01`).
3. Additionner les articles.
4. Contrôler et appliquer le code promo (`ENG-DISC-01` à `ENG-DISC-04`).
5. Appliquer les points sur le montant restant (`ENG-LOY-03`).
6. Répartir les remises entre les lignes (`ENG-DISC-06`).
7. Calculer la livraison, sa gratuité puis `FREESHIP` (`ENG-SHIP-01`, `ENG-SHIP-02`, `ENG-DISC-05`).
8. Répartir la livraison entre les taux de TVA (`ENG-VAT-03`).
9. Calculer HT et TVA par taux (`ENG-VAT-02`).
10. Calculer les points à gagner et la période de livraison (`ENG-LOY-01`, `ENG-SHIP-03`).

### 6.2 Exemple suivi

2 livres à 24,90 € et 1 casque à 79,99 €, code `WELCOME10`, livraison standard en France. Valeurs recalculées avec `computeQuote`, en centimes.

| Étape           | Calcul                                                                 | Résultat                         |
| --------------- | ---------------------------------------------------------------------- | -------------------------------- |
| Articles        | 2 × 2 490 + 7 999                                                      | 12 979                           |
| Remise          | 12 979 × 10 / 100 = 1 297,9, arrondi au demi supérieur                 | 1 298                            |
| Part du livre   | 1 298 × 4 980 / 12 979 = 498,04, tronqué                               | 498                              |
| Part du casque  | 1 298 × 7 999 / 12 979 = 799,95, tronqué à 799, plus 1 centime restant | 800                              |
| Articles nets   | 12 979 − 1 298                                                         | 11 681                           |
| Livraison       | 11 681 ≥ 5 000, donc offerte                                           | 0                                |
| TVA 20 %        | TTC 7 199, HT = 7 199 / 1,2                                            | HT 5 999, TVA 1 200              |
| TVA 5,5 %       | TTC 4 482, HT = 4 482 / 1,055                                          | HT 4 248, TVA 234                |
| Total           | 11 681 + 0                                                             | TTC 11 681, HT 10 247, TVA 1 434 |
| Points à gagner | 116 euros entiers, niveau Bronze                                       | 116                              |

Les autres exemples `EX-01` à `EX-07` sont dans [regles-metier.md](regles-metier.md). `EX-01`, `EX-02`, `EX-03`, `EX-05` et `EX-07` ont été recalculés avec le moteur : résultats identiques.

### 6.3 Constantes de `DEFAULT_RULES`

| Constante                                      | Valeur                                                                                                                                     | Règle                        |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| `version`                                      | `2026.10.1`                                                                                                                                | Renvoyée avec chaque devis   |
| `defaultVatBp`, `vatBpByCategory`              | 2 000 (20 %), `Books` : 550 (5,5 %)                                                                                                        | `ENG-VAT-01`                 |
| `limits`                                       | 50 lignes, 20 unités par ligne                                                                                                             | `ENG-QUOTE-01`               |
| `coupons`                                      | 4 codes                                                                                                                                    | `ENG-DISC-01`                |
| `shipping.methods`                             | Tarifs, suppléments et délais par zone                                                                                                     | `ENG-SHIP-01`, `ENG-SHIP-03` |
| `shipping.freeStandardThresholdFr`             | 5 000 centimes                                                                                                                             | `ENG-SHIP-02`                |
| `shipping.includedGrams`                       | 1 000 g                                                                                                                                    | `ENG-SHIP-01`                |
| `shipping.frCountries`, `shipping.euCountries` | FR et MC, 26 pays                                                                                                                          | `ENG-SHIP-01`                |
| `loyalty`                                      | 1 point par 100 centimes, niveaux à 0, 500 et 1 500, multiplicateurs 1, 1,25 et 1,5, 365 jours, 100 points = 500 centimes, 30 % au maximum | `ENG-LOY-01` à `ENG-LOY-03`  |
| `installments`                                 | 3 ou 4, de 10 000 à 200 000 centimes                                                                                                       | `ENG-INST-01`                |
| `returns.withdrawalDays`                       | 14 jours                                                                                                                                   | `ENG-RET-01`                 |
| `inventory`                                    | Fenêtre 30 j, délai 7 j, sécurité 3 j, couverture 30 j, minimum 5                                                                          | `ENG-INV-01`, `ENG-INV-02`   |
| `retention`                                    | Compte 1 095 j, commande 10 ans, choix de cookies 182 j, preuve + 5 ans, journal 365 j, panier 30 j, alerte 365 j, e-mail simulé 365 j     | `ENG-PRIV-01`, `ENG-PRIV-03` |
| `quoteTtlMinutes`                              | 15. La route utilise une valeur écrite en dur, égale                                                                                       | `API-CHK-03`                 |

| ID           | Exigence                                                                              | Source                            | Preuve    |
| ------------ | ------------------------------------------------------------------------------------- | --------------------------------- | --------- |
| `ET-CALC-01` | Le moteur ne contient aucun défaut volontaire. Les défauts sont ajoutés autour de lui | `src/backend/faults.js`           | [Vérifié] |
| `ET-CALC-02` | Des tests à données aléatoires vérifient que les sommes restent exactes               | `tests/engine/invariants.test.js` | [Vérifié] |

## 7. Modèle de données

Un magasin de documents JSON, une collection par type.

| Collection    | Champs                                                                                                                                                                                                                                                                                                                                  | Contraintes et origine                                           |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `products`    | `id`, `sku`, `name`, `description`, `category`, `price`, `oldPrice`, `stock`, `weightGrams`, `rating`, `reviews`, `badge`, `isNew`, `image`, `promoStart`, `promoEnd`, `active`                                                                                                                                                         | Données de départ. Prix en centimes TTC                          |
| `users`       | `id`, `username`, `passwordHash`, `role`, `locked`, `firstName`, `lastName`, `email`, `phone`, `address`, `newsletter`, `faultProfile`, `createdAt`, `lastActivityAt`, `failedLogins`, `lockedUntil`                                                                                                                                    | `id` = identifiant en minuscules. `role` : `customer` ou `admin` |
| `sessions`    | `id`, `userId`, `expiresAt`                                                                                                                                                                                                                                                                                                             | `id` = empreinte SHA-256 du jeton                                |
| `quotes`      | `id`, `userId`, `request`, `quote`, `createdAt`, `expiresAt`, `used`                                                                                                                                                                                                                                                                    | `userId` vide pour un visiteur                                   |
| `orders`      | `id`, `userId`, `username`, `date`, `status`, `invoiceNumber`, `lines[]`, `totals`, `merchandiseNet`, `standardShippingCost`, `coupon`, `shippingMethod`, `shippingAddress`, `delivery`, `deliveredAt`, `payment{method, last4, installments}`, `installmentPlan`, `loyaltyPointsEarned`, `loyaltyPointsRedeemed`, `refunded`, `return` | Créée depuis un devis. 6 statuts                                 |
| `idempotency` | `id`, `orderId`                                                                                                                                                                                                                                                                                                                         | `id` = client et clé                                             |
| `reviews`     | `id`, `productId`, `userId`, `author`, `rating`, `comment`, `date`                                                                                                                                                                                                                                                                      | Un par client et par produit                                     |
| `wishlists`   | `id`, `productIds[]`                                                                                                                                                                                                                                                                                                                    | `id` = client                                                    |
| `loyalty`     | `id`, `entries[{type, points, date, orderId}]`                                                                                                                                                                                                                                                                                          | `type` : `earn`, `redeem`, `restore`, `revoke`                   |
| `consents`    | `id`, `subject`, `kind`, `choices`, `policyVersion`, `date`                                                                                                                                                                                                                                                                             | Sujet pseudonyme. `kind` : `visitor` ou `newsletter`             |
| `stockAlerts` | `id`, `userId`, `productId`, `date`, `notified`                                                                                                                                                                                                                                                                                         | Accord explicite                                                 |
| `emails`      | `id`, `userId`, `to`, `template`, `data`, `date`                                                                                                                                                                                                                                                                                        | Jamais envoyés. Numérotation propre : `MAIL-000001`. 10 modèles  |
| `logs`        | `id`, `date`, `event`, `subject`                                                                                                                                                                                                                                                                                                        | Sujet pseudonyme                                                 |
| `meta`        | `clock`, `scenario`, `ids`, `invoice`, `emails`                                                                                                                                                                                                                                                                                         | Horloge figée, scénario, graine, dernier numéro de facture       |

| ID           | Exigence                                                                                                                                                   | Source                                        | Preuve    |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | --------- |
| `ET-DATA-01` | Les transactions s'exécutent l'une après l'autre et s'annulent en cas d'erreur                                                                             | `src/backend/store.js`, `MemoryDocumentStore` | [Vérifié] |
| `ET-DATA-02` | Un identifiant est aléatoire, ou séquentiel si une graine est fixée : `ORD-<graine en base 36>-<compteur>`. Un identifiant existant n'est jamais réutilisé | `src/backend/context.js`, `newId`             | [Vérifié] |

## 8. État, navigation et URL

La navigation utilise la partie `#` de l'adresse. Les vues sont dans la [section 4 des spécifications fonctionnelles](SPECIFICATIONS_FONCTIONNELLES.md#4-carte-des-écrans).

| Paramètre | Valeurs                                | Défaut                           | Effet                                               |
| --------- | -------------------------------------- | -------------------------------- | --------------------------------------------------- |
| `qa`      | `1`                                    | Préférence                       | Affiche la barre QA                                 |
| `now`     | ISO 8601 avec fuseau, `+` écrit `%2B`  | Heure réelle                     | Fige l'horloge, jusqu'à « Temps réel »              |
| `seed`    | Entier de 0 à 1 000 000, ou `off`      | Aléatoire                        | Identifiants séquentiels. Un texte équivaut à `off` |
| `lang`    | Commence par `fr` ou `en`              | Préférence, navigateur, français | Langue de l'interface                               |
| `latency` | De 0 à 30 000 ms                       | 0                                | Attente avant chaque appel                          |
| `fail`    | `route:code`, séparés par des virgules | Aucune                           | Panne sans appel réseau                             |

| ID            | Exigence                                                                                               | Source                               | Preuve    |
| ------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------ | --------- |
| `ET-ARCHI-08` | Une vue protégée envoie à la connexion, puis revient à l'adresse demandée                              | `src/ui/core/router.js`, `PROTECTED` | [Vérifié] |
| `ET-ARCHI-09` | La recherche, les filtres et la page du catalogue ne sont pas dans l'adresse : ils ne se partagent pas | `src/ui/app.js`, `App`               | [Vérifié] |

## 9. Persistance

| Emplacement      | Clé               | Contenu                                                | Durée                             | Effacement                        |
| ---------------- | ----------------- | ------------------------------------------------------ | --------------------------------- | --------------------------------- |
| `localStorage`   | `qads2:db`        | Toutes les données du back-end, dans la page seulement | Sans limite                       | Écran de reprise, données du site |
| `localStorage`   | `qads2:cart`      | Produits et quantités                                  | 30 jours                          | Commande, réinitialisation        |
| `localStorage`   | `qads2:prefs`     | Langue, thème, tri, nombre par page, barre QA          | Sans limite                       | Données du site                   |
| `localStorage`   | `qads2:consent`   | Choix, date, version                                   | 182 jours                         | Expiration                        |
| `localStorage`   | `qads2:recent`    | 4 produits au maximum                                  | Sans limite                       | Retrait du consentement           |
| `localStorage`   | `qads2:visitor`   | Identifiant aléatoire de la preuve de consentement     | Sans limite                       | Données du site                   |
| `localStorage`   | `qads2:exercises` | Exercices QA cochés                                    | Sans limite                       | Données du site                   |
| `sessionStorage` | `qads2:session`   | Jeton, dans la page seulement                          | 8 heures ou fermeture de l'onglet | Déconnexion                       |
| Cookie           | `qads_session`    | Jeton, avec l'API Node seulement                       | 8 heures                          | Déconnexion                       |
| Fichier          | `data/db.json`    | Toutes les données de l'API Node                       | Sans limite                       | Supprimer le fichier              |

| ID           | Exigence                                                                                                                                               | Source                                               | Preuve    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | --------- |
| `ET-DATA-03` | Une valeur locale invalide est ignorée et supprimée                                                                                                    | `src/ui/state.js`, `VALID`                           | [Vérifié] |
| `ET-DATA-04` | Si le stockage est bloqué ou plein, les données restent en mémoire                                                                                     | `src/backend/local-backend.js`, `createBrowserStore` | [Vérifié] |
| `ET-DATA-06` | Dans la page, chaque transaction relit d'abord les données écrites par les autres onglets. Un verrou du navigateur (Web Locks) les exécute une par une | `src/backend/local-backend.js`, `createBrowserStore` | [Vérifié] |
| `ET-DATA-05` | Le fichier du serveur est écrit à côté, puis renommé : une coupure ne l'abîme pas                                                                      | `server/file-store.js`, `createFileStore`            | [Vérifié] |

## 10. Différences entre les deux modes

| Point                              | Dans la page                                           | API Node                                                                                                   |
| ---------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Lancement                          | Site en ligne ou `npm run dev`                         | `npm run server` et `npm run dev:server`                                                                   |
| Données                            | `localStorage` ou mémoire, propres à chaque navigateur | `data/db.json`, communes à tous                                                                            |
| Session                            | Jeton dans `sessionStorage`, en-tête `Authorization`   | Cookie `HttpOnly`, `SameSite=Strict`                                                                       |
| CSRF, CORS                         | Sans objet                                             | En-tête `X-Requested-With: qads`, origines autorisées                                                      |
| Limitation de débit                | Aucune                                                 | 600 requêtes par minute, 10 connexions par minute                                                          |
| Taille des requêtes                | Sans limite                                            | 100 Ko                                                                                                     |
| Hachage des nouveaux mots de passe | 10 000 itérations                                      | 100 000 itérations                                                                                         |
| Défauts et mode démo               | Toujours actifs                                        | `QADS_FAULTS=0`, `QADS_DEMO=0`                                                                             |
| Bandeau « Mode démo »              | Affiché                                                | Masqué                                                                                                     |
| Barre QA                           | `local` ou `local (mémoire)`                           | `server`                                                                                                   |
| Codes propres                      | —                                                      | `RATE_LIMITED`, `CSRF_HEADER_MISSING`, `ORIGIN_NOT_ALLOWED`, `PAYLOAD_TOO_LARGE`, `UNSUPPORTED_MEDIA_TYPE` |

Les comptes de démo utilisent 1 000 itérations dans les deux modes, car leurs mots de passe sont publics.

## 11. Sécurité

| Menace                         | Protection                                      | Règle                   |
| ------------------------------ | ----------------------------------------------- | ----------------------- |
| Injection de script            | Rendu neutralisé par défaut, CSP                | `WEB-SEC-01`            |
| Prix modifié par le client     | Aucun prix accepté, recalcul à la commande      | `SEC-08`, `API-CHK-04`  |
| Accès à la commande d'un autre | Contrôle du propriétaire, réponse 404           | `SEC-07`                |
| Vol de session                 | Cookie `HttpOnly`, jeton haché dans les données | `SEC-01`                |
| CSRF                           | En-tête obligatoire et `SameSite=Strict`        | `SEC-03`                |
| Essais de mots de passe        | Blocage après 5 échecs, limite par minute       | `API-AUTH-03`, `SEC-05` |
| Fuite dans les journaux        | Pseudonymes                                     | `SEC-09`                |

| ID          | Exigence                                                                                                                                                      | Source                               | Preuve            |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------------- |
| `SEC-01`    | Le cookie est `HttpOnly` et `SameSite=Strict`. L'option `Secure` existe dans le code, mais `npm run server` ne l'active pas : le serveur est local et en HTTP | `server/app.js`, `createQadsServer`  | [Vérifié]         |
| `SEC-03`    | Une écriture sans `X-Requested-With: qads` reçoit 403                                                                                                         | `server/app.js`, `createQadsServer`  | [Vérifié]         |
| `SEC-05`    | 600 requêtes par minute et par adresse IP, 10 connexions par minute, puis 429 avec `Retry-After: 60`                                                          | `server/app.js`, `createRateLimiter` | [Vérifié]         |
| `SEC-09`    | Les journaux contiennent un pseudonyme de 16 caractères, jamais l'identifiant ni le mot de passe                                                              | `src/backend/context.js`, `log`      | [Vérifié]         |
| `SEC-10`    | Une requête anormale reçoit une erreur normalisée et n'arrête jamais le serveur                                                                               | `server/app.js`, `createQadsServer`  | [Vérifié]         |
| `ET-SEC-01` | Le serveur Node écoute seulement `127.0.0.1`                                                                                                                  | `server/start.js`, `main`            | [Lu dans le code] |
| `ET-SEC-02` | Réponses avec `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer` et une CSP fermée                                                            | `server/app.js`, `SECURITY_HEADERS`  | [Vérifié]         |

**Content-Security-Policy de la page construite**

| Directive     | Valeur                                            | Effet                              |
| ------------- | ------------------------------------------------- | ---------------------------------- |
| `default-src` | `'self'`                                          | Tout vient du site                 |
| `script-src`  | `'self'`                                          | Aucun script intégré ni externe    |
| `style-src`   | `'self'`                                          | Aucun style intégré                |
| `img-src`     | `'self' data:`                                    | Images du site et icône intégrée   |
| `font-src`    | `'self'`                                          | Police hébergée dans le dépôt      |
| `connect-src` | `'self'`, plus l'adresse de l'API en mode serveur | Aucun autre appel                  |
| `base-uri`    | `'self'`                                          | Adresse de base protégée           |
| `form-action` | `'self'`                                          | Formulaires vers le site seulement |
| `object-src`  | `'none'`                                          | Aucun module externe               |

En développement, Vite ajoute `'unsafe-inline'` aux styles et les connexions `ws:`.

## 12. Outils QA

| Outil               | Commande                                 | Effet                                                                                               |
| ------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Scénario            | `POST /demo/reset`                       | Recharge un des 6 jeux de données                                                                   |
| Horloge             | `POST /demo/clock`, `DELETE /demo/clock` | Pilote promotions, codes, retours, livraison, points, purge, devis et sessions                      |
| Identifiants        | `POST /demo/ids`                         | Suite prévisible. Le compteur revient à 0 à chaque appel, et les identifiants déjà pris sont sautés |
| Latence, pannes     | Client de la page                        | Agit avant l'appel                                                                                  |
| Défauts volontaires | Compte connecté                          | 14 défauts, 6 profils                                                                               |

| ID         | Exigence                                                                       | Source                                 | Preuve    |
| ---------- | ------------------------------------------------------------------------------ | -------------------------------------- | --------- |
| `ET-QA-01` | Un défaut s'active si le compte a le bon profil et si les défauts sont activés | `src/backend/faults.js`, `faultActive` | [Vérifié] |
| `ET-QA-02` | 7 défauts agissent dans le back-end et 7 dans l'interface                      | `src/backend/faults.js`, `FAULTS`      | [Vérifié] |

La nature exacte des défauts n'est pas décrite ici. [comptes-de-test.md](../qa/comptes-de-test.md) indique où chercher.

## 13. Accessibilité et internationalisation

| ID            | Exigence                                                                                                     | Source                                 | Preuve            |
| ------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ----------------- |
| `ET-ARCHI-10` | La langue de la page suit la langue choisie                                                                  | `src/ui/app.js`, `render`              | [Vérifié]         |
| `ET-ARCHI-11` | Les messages sont annoncés avec `role="status"` ou `role="alert"`                                            | `src/ui/views/layout.js`, `layout`     | [Vérifié]         |
| `ET-ARCHI-12` | Après un nouveau rendu, le focus revient sur l'élément qui l'avait, grâce à son sélecteur ou son identifiant | `src/ui/app.js`, `render`              | [Lu dans le code] |
| `ET-ARCHI-13` | Le graphique des ventes a un tableau équivalent                                                              | `src/ui/views/admin.js`, `chart`       | [Vérifié]         |
| `ET-ARCHI-15` | Un champ refusé porte `aria-invalid` et `aria-describedby` vers son message                                  | `src/ui/views/components.js`, `field`  | [Vérifié]         |
| `ET-ARCHI-14` | 581 textes par langue. Un test bloque toute clé manquante. Les noms de produits restent en anglais           | `src/i18n/fr.json`, `src/i18n/en.json` | [Vérifié]         |

## 14. Testabilité

| ID         | Exigence                                                                                                                         | Source                             | Preuve    |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | --------- |
| `ET-QA-03` | La vue porte `data-view` (nom) et `data-state` (`loading`, `ready`, `error`, `empty`). Attendre `ready` ou `empty`, pas un délai | `src/ui/views/layout.js`, `layout` | [Vérifié] |
| `ET-QA-04` | Les sélecteurs sont déclarés dans un seul fichier et ne sont jamais renommés sans note dans `CHANGELOG.md`                       | `src/ui/testids.js`, `TID`         | [Vérifié] |

**Contrats à ne pas casser pour le dépôt Playwright** : sélecteurs, adresses des vues, paramètres d'URL, comptes, cartes, codes promo, scénarios, codes d'erreur et clés de stockage.

**Liste des 140 `data-testid`**, `{id}` étant la partie variable :

| Zone                        | `data-testid`                                                                                                                                                                                                                                                                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page                        | `logo`, `nav-{id}`, `cart-badge`, `message`, `message-dismiss`, `lang-{id}`, `theme-toggle`, `logout`, `reset-demo`, `demo-banner`, `view`, `boot-reset`                                                                                                                                                                                                 |
| Consentement                | `consent-banner`, `consent-accept-all`, `consent-reject-all`, `consent-customize`, `consent-save`, `consent-manage`                                                                                                                                                                                                                                      |
| Catalogue                   | `search-input`, `search-submit`, `category-filter`, `sort-select`, `per-page-select`, `filter-min`, `filter-max`, `filter-in-stock`, `filter-rating`, `reset-filters`, `product-card-{id}`, `product-add-cart-{id}`, `product-add-wishlist-{id}`, `product-compare-{id}`, `product-price-{id}`, `page-{id}`, `recently-viewed`                           |
| Fiche produit               | `detail-title`, `detail-qty`, `detail-add-cart`, `detail-stock-alert`, `installments-simulator`, `installment-{id}`, `review-form`, `review-submit`, `review-{id}`, `review-edit`, `review-edit-form`, `review-edit-submit`, `review-edit-cancel`, `review-delete`                                                                                       |
| Comparateur                 | `compare-table`, `compare-remove-{id}`                                                                                                                                                                                                                                                                                                                   |
| Panier                      | `cart-item-{id}`, `cart-qty-{id}`, `cart-remove-{id}`, `cart-total`, `coupon-input`, `coupon-apply`, `coupon-remove`, `shipping-method`, `shipping-country`, `delivery-estimate`, `summary-{id}`, `vat-{id}`, `checkout-link`                                                                                                                            |
| Commande                    | `checkout-step-{id}`, `checkout-address`, `checkout-field-{id}`, `checkout-next`, `checkout-back`, `loyalty-redeem`, `installments-choice`, `payment-method`, `payment-card`, `place-order`                                                                                                                                                              |
| Commandes, retours, facture | `order-confirmation`, `order-number`, `order-{id}`, `order-status-{id}`, `order-cancel-{id}`, `order-invoice-{id}`, `return-form`, `return-qty-{id}`, `return-quote`, `return-submit`, `return-result`, `invoice`, `invoice-print`, `order-reorder`                                                                                                      |
| Connexion, inscription      | `login-username`, `login-password`, `login-submit`, `register-{id}`, `register-submit`                                                                                                                                                                                                                                                                   |
| Compte                      | `wishlist-move-{id}`, `profile-{id}`, `profile-submit`, `loyalty-balance`, `loyalty-tier`, `loyalty-history`, `preferences-submit`, `my-data-export`, `my-data-newsletter`, `my-data-delete-password`, `my-data-delete`, `privacy-policy`, `password-current`, `password-new`, `password-confirm`, `password-submit`, `email-{id}`, `email-subject-{id}` |
| Administration              | `admin-product-{id}`, `admin-stock-{id}`, `admin-price-{id}`, `admin-active-{id}`, `admin-save-{id}`, `admin-order-{id}`, `admin-status-{id}`, `kpi-{id}`, `kpi-from`, `kpi-to`, `kpi-chart`, `reorder-{id}`, `admin-purge`, `admin-purge-result`                                                                                                        |
| Exercices QA                | `exercise-level`, `exercises-progress`, `exercise-{id}`, `exercise-done-{id}`, `exercise-start-{id}`                                                                                                                                                                                                                                                     |
| Barre QA                    | `qa-toolbar`, `qa-scenario`, `qa-reset`, `qa-clock`, `qa-clock-freeze`, `qa-clock-real`, `qa-latency`, `qa-fail`, `qa-apply`, `qa-info`                                                                                                                                                                                                                  |

## 15. Qualité, CI/CD et exploitation

| Commande                               | Rôle                                                |
| -------------------------------------- | --------------------------------------------------- |
| `npm run dev`                          | Application avec back-end dans la page, port 5173   |
| `npm run server`, `npm run dev:server` | API Node, puis application branchée dessus          |
| `npm test`, `npm run test:coverage`    | Tests, avec ou sans couverture                      |
| `npm run test:mutation`                | Tests de mutation du moteur, facultatifs            |
| `npm run lint`, `npm run format:check` | Analyse et mise en forme, fichiers Markdown compris |
| `npm run docs`                         | Régénère sélecteurs, traçabilité et OpenAPI         |
| `npm run quality`                      | Tout ce que contrôle la CI                          |
| `npm run build`, `npm run preview`     | Construction et aperçu, port 4173                   |

| ID         | Exigence                                                                                                                      | Source                     | Preuve            |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ----------------- |
| `ET-CI-01` | Seuils de couverture par fichier : 80 %. Pour `src/engine` : 95 %, et 90 % des branches                                       | `vitest.config.js`         | [Vérifié]         |
| `ET-CI-02` | La CI lance format, lint, tests avec couverture, traçabilité et construction, à chaque push sur `main` et chaque pull request | `.github/workflows/ci.yml` | [Lu dans le code] |
| `ET-CI-03` | Le déploiement sur GitHub Pages n'a lieu que depuis `main`, après réussite                                                    | `.github/workflows/ci.yml` | [Lu dans le code] |
| `ET-CI-04` | Dependabot est désactivé volontairement                                                                                       | Commit `1bc06c2`           | [Vérifié]         |

Mesure du 27/12/2026 : 256 tests dans 30 fichiers, tous réussis. Couverture : 99,93 % des lignes, 96,49 % des branches. 104 règles documentées, toutes citées par un test.

| Variable                        | Défaut                                               | Rôle                              |
| ------------------------------- | ---------------------------------------------------- | --------------------------------- |
| `PORT`                          | 3000                                                 | Port de l'API                     |
| `QADS_DB_FILE`                  | `data/db.json`                                       | Fichier de données                |
| `QADS_ALLOWED_ORIGINS`          | `http://localhost:5173,http://localhost:4173`        | Origines autorisées               |
| `QADS_DEMO`                     | Actif, `0` pour couper                               | Routes `/demo/*` et horloge figée |
| `QADS_FAULTS`                   | Actif, `0` pour couper                               | Défauts volontaires               |
| `VITE_API_MODE`, `VITE_API_URL` | `server`, `http://localhost:3000` dans `.env.server` | Mode de l'interface               |

| Problème                       | Solution                                                    |
| ------------------------------ | ----------------------------------------------------------- |
| L'application ne démarre pas   | « Effacer les données locales et recharger »                |
| Erreur réseau en mode API Node | Vérifier que `npm run server` tourne, et ouvrir `localhost` |
| Dates inattendues              | Barre QA, « Temps réel » : l'horloge est peut-être figée    |
| Repartir de zéro               | « Réinitialiser les données de démo »                       |

## 16. Décisions d'architecture

| Décision                               | Raison                                                        | Conséquence                                     |
| -------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------- |
| JavaScript sans framework              | Énoncée dans le README, raison non écrite. Déduit du code     | Rendu, routeur et validation écrits à la main   |
| Même back-end dans la page et sur Node | Fonctionner sur GitHub Pages sans service externe (README)    | Sécurité simulée dans la page                   |
| Montants en centimes entiers           | Éviter les erreurs d'arrondi (`src/engine/money.js`)          | Conversion en euros à l'affichage seulement     |
| Défauts hors du moteur                 | Garder un calcul de référence juste (`src/backend/faults.js`) | Comparaison possible avec un compte normal      |
| Préfixe `qads2:`                       | Ne pas relire les données de la v1 (CHANGELOG 2.0.1)          | Les données de la v1 restent dans le navigateur |
| TVA française partout                  | Simplification volontaire (guide du testeur)                  | Pas de TVA selon le pays                        |
| Schémas de validation maison           | Déduit du code : aucune dépendance                            | OpenAPI généré depuis les mêmes schémas         |
