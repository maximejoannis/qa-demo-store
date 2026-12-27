# Changelog

## 2.1.0 — 2026-12-27

Cinq évolutions du [Product Backlog](docs/PRODUCT_BACKLOG.md). Aucun `data-testid` existant ne change.

### Ajouté

- **US-54** : les e-mails simulés (`#/emails`, `GET /me/emails`). Rien n'est envoyé.
- **US-55** : 16 exercices QA guidés par niveau (`#/exercises`), avec une progression gardée dans le navigateur.
- **US-57** : « Commander à nouveau » dans le détail d'une commande.
- **US-58** : le changement de mot de passe dans le profil (`PUT /me/password`), qui ferme les autres sessions.
- **US-60** : la modification et la suppression de son avis (`PUT` et `DELETE /products/:id/reviews/mine`).
- 17 `data-testid`, le code d'erreur `REVIEW_NOT_FOUND`, et le champ `mine` dans les avis d'un produit.

### Modifié

- La purge supprime les e-mails simulés de plus d'un an et renvoie le compteur `emailsDeleted`.
- L'export des données contient les e-mails simulés.
- Le pied de page a deux liens de plus. Les numéros de commande obtenus avec `?seed=` ne changent pas.

## 2.0.3 — 2026-12-27

Corrige l'écart majeur EC-37 et les 8 écarts moyens EC-06 à EC-13 de `docs/specs/ECARTS_ET_QUESTIONS.md`. Aucun `data-testid`, aucune route et aucun code d'erreur ne change.

### Corrigé

- **EC-37** : dans la commande, un double clic avance d'une seule étape. Il ne valide plus un écran que le client n'a pas vu.
- **EC-06** : deux onglets partagent les mêmes données et le même panier au lieu de s'écraser.
- **EC-07** : supprimer un compte efface aussi ses devis et ses clés d'idempotence. La purge nettoie les clés laissées par les anciennes suppressions.
- **EC-08** : la facture et les avis utilisent la date de Paris, même entre minuit et 2 h.
- **EC-09** : « Aller au contenu » déplace le focus vers le contenu, sans changer de page.
- **EC-10** : une adresse mal encodée (`#/%`) affiche « Page introuvable ».
- **EC-11** : le message nomme les champs à corriger. Chaque champ fautif est marqué, avec son format attendu. L'étape Adresse applique les mêmes règles que l'API.
- **EC-12** : un message disparaît au changement de page, sauf s'il annonce la nouvelle page.
- **EC-13** : contrastes d'au moins 4,5:1 pour le badge de promotion (thème sombre) et les textes de la page Fidélité.

### À savoir pour les tests automatisés

- Deux textes changent. « Certains champs sont invalides. » et « Complétez tous les champs obligatoires. » sont maintenant suivis des champs à corriger.
- Un message lu après un changement de page n'est plus affiché. Vérifiez-le avant de naviguer.

## 2.0.2 — 2026-12-27

Corrige les 5 écarts majeurs EC-01 à EC-05 de `docs/specs/ECARTS_ET_QUESTIONS.md`. Aucun `data-testid`, aucune route et aucun code d'erreur ne change.

### Corrigé

- **EC-01** : une carte `constructor` ou une adresse mal encodée n'arrête plus l'API Node. La réponse est `INVALID_CARD` (422) ou `BAD_REQUEST` (400). Toute autre erreur imprévue renvoie `INTERNAL_ERROR` (500) et le serveur continue.
- **EC-02** : un double clic sur « Commander » crée une seule commande. L'interface envoie la même `Idempotency-Key` tant que le devis affiché ne change pas.
- **EC-03** : l'interface commande avec le devis affiché. Si le prix a changé ou si le devis a expiré, elle affiche le nouveau total et attend une nouvelle validation.
- **EC-04** : avec une graine, recharger la page ne réutilise plus le numéro d'une commande existante.
- **EC-05** : l'étape Livraison affiche le pays de l'adresse.

### À savoir pour les tests automatisés

- Après 15 minutes sur le tunnel, le premier clic sur « Commander » affiche « Le devis a expiré ». Il faut cliquer une seconde fois.
- Avec `?seed=42`, la suite des numéros reste identique sur des données neuves ou réinitialisées. Sur des données existantes, les numéros déjà pris sont sautés.

## 2.0.1 — 2026-10-18

### Corrigé

- Démarrage impossible (« Invalid ISO date: undefined ») dans un navigateur qui avait déjà ouvert la v1 sur la même adresse : la v1 stockait `qads:cart` sous une autre forme. Les clés v2 utilisent désormais le préfixe `qads2:` et chaque valeur lue est vérifiée (une valeur invalide est ignorée et supprimée). Test `WEB-CART-04`, reproduit dans Chromium avec de vraies données v1.
- L'écran d'erreur de démarrage propose un bouton « Effacer les données locales et recharger » (`data-testid="boot-reset"`).

## 2.0.0 — 2026-10-18

Réécriture complète, toujours en HTML, CSS et JavaScript vanilla (modules ES, Vite), un seul `package.json`.

### Ajouté

- Moteur de calcul côté back-end (`src/engine`) : TVA par taux, remises réparties au prorata, livraison par zone et poids, jours ouvrés et fériés, fidélité, paiement en plusieurs fois, rétractation, KPI, réapprovisionnement, durées de conservation.
- Back-end partagé (`src/backend`, routes `/api/v1/*`) exécuté dans la page (localStorage, repli en mémoire) et par une API Node optionnelle (`npm run server`).
- RGPD : bandeau de consentement, politique de confidentialité, export et suppression du compte, purge.
- Outils QA : barre d'outils, scénarios de données, horloge pilotable, identifiants déterministes, injection de latence et de pannes, six comptes à problème, contrat de `data-testid`, OpenAPI.
- Français et anglais, thème sombre, accessibilité WCAG 2.2 AA, couleurs d'`instructions.txt`, police Poppins auto-hébergée.
- 220 tests unitaires, couverture par fichier ≥ 80 % (moteur ≥ 95 %), matrice de traçabilité, tests de mutation facultatifs, Dependabot.

### Modifié

- Les prix affichés sont TTC (la v1 ajoutait la TVA à l'affichage) ; tous les montants sont recalculés par le back-end.
- Dates calculées en heure de Paris (la v1 utilisait UTC).
- Mots de passe hachés (PBKDF2) au lieu d'être stockés en clair.
- Rendu HTML échappé par défaut.
- CI : une file de concurrence par branche, Node lu dans `.nvmrc`, contrôle de traçabilité.

### Conservé

- Les 25 `data-testid` de la v1, les comptes et mots de passe de démonstration, les cartes de test, les codes promo, l'URL GitHub Pages.

### Supprimé

- Les modules v1 (`src/admin`, `auth`, `cart`, `catalog`, …) et leurs tests, remplacés par le moteur, le back-end et l'interface v2 (correspondance dans `docs/rapport-v2.md`).
