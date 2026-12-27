# Product Backlog : QA Demo Store

Liste priorisée de ce que l'utilisateur peut faire dans la boutique, et des évolutions proposées.

- **Version de référence :** 2.1.0
- **Date :** 27/12/2026

## Légende

| Priorité | Signification                                                                            |
| -------- | ---------------------------------------------------------------------------------------- |
| **P1**   | Indispensable : sans elle, le client ne peut plus trouver, commander ou suivre un achat  |
| **P2**   | Importante : elle sert un usage régulier, l'entraînement QA ou la protection des données |
| **P3**   | Confort : la boutique reste complète et utile sans elle                                  |

| Statut   | Signification                                                |
| -------- | ------------------------------------------------------------ |
| Livrée   | La fonctionnalité existe dans l'application                  |
| Proposée | Idée à valider par le Product Owner                          |
| À faire  | Évolution validée par le Product Owner, pas encore commencée |
| En cours | Évolution validée, en cours de réalisation                   |

| Taille | Signification                                                      |
| ------ | ------------------------------------------------------------------ |
| S      | Un écran ou une règle, sans nouvelle donnée enregistrée ou presque |
| M      | Plusieurs écrans ou une nouvelle donnée                            |
| L      | Nouvelle donnée, nouvelles routes d'API et plusieurs écrans        |

Dans chaque priorité, les user stories vont de la plus à la moins importante, puis viennent les évolutions livrées depuis la version 2.1.0. Un numéro ne change jamais, même si la priorité change. Les profils sont ceux des [spécifications](specs/SPECIFICATIONS_FONCTIONNELLES.md#12-utilisateurs-et-besoins). Un client peut aussi faire tout ce que fait un visiteur.

Les critères d'acceptation des user stories livrées sont dans la fiche liée. Les [écarts gardés pour l'entraînement](specs/ECARTS_ET_QUESTIONS.md) ne sont pas des user stories.

## Synthèse

| Priorité  | Livrées | À faire | Proposées |
| --------- | ------- | ------- | --------- |
| P1        | 11      | 0       | 0         |
| P2        | 35      | 0       | 3         |
| P3        | 12      | 0       | 4         |
| **Total** | **58**  | **0**   | **7**     |

## P1 : indispensable

| ID    | En tant que | Je veux                                               | Afin de                          | Statut | Spécification                                                                                              |
| ----- | ----------- | ----------------------------------------------------- | -------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------- |
| US-01 | Visiteur    | Parcourir les produits page par page                  | découvrir la boutique            | Livrée | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                      |
| US-02 | Visiteur    | Chercher un produit par mot-clé                       | trouver vite ce que je cherche   | Livrée | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                      |
| US-03 | Visiteur    | Consulter la fiche d'un produit                       | décider de l'acheter             | Livrée | [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit)               |
| US-04 | Visiteur    | Ajouter un produit à mon panier                       | préparer ma commande             | Livrée | [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit)               |
| US-05 | Visiteur    | Changer les quantités et retirer un article           | ajuster mon panier               | Livrée | [EF-PANIER-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-01--gérer-son-panier)                      |
| US-06 | Visiteur    | Connaître le total avec la livraison et la TVA        | savoir ce que je vais payer      | Livrée | [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total)      |
| US-07 | Visiteur    | Créer un compte                                       | pouvoir commander                | Livrée | [EF-COMPTE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-01--créer-un-compte)                       |
| US-08 | Client      | Me connecter et me déconnecter                        | retrouver et protéger mon compte | Livrée | [EF-COMPTE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-02--se-connecter-et-se-déconnecter)        |
| US-09 | Client      | Commander en 4 étapes, puis recevoir une confirmation | acheter mon panier               | Livrée | [EF-CMD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cmd-01--passer-une-commande)                         |
| US-10 | Client      | Payer par carte de test ou à la livraison             | régler ma commande               | Livrée | [EF-PAIE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-paie-01--payer-sa-commande)                         |
| US-11 | Client      | Consulter mes commandes et leur statut                | suivre mes achats                | Livrée | [EF-SUIVI-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-01--consulter-ses-commandes-et-ses-factures) |

## P2 : importante

| ID    | En tant que    | Je veux                                                         | Afin de                                   | Statut | Spécification                                                                                              |
| ----- | -------------- | --------------------------------------------------------------- | ----------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------- |
| US-12 | Visiteur       | Filtrer les produits par catégorie, prix, note et disponibilité | réduire la liste                          | Livrée | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                      |
| US-13 | Visiteur       | Trier les produits par nom, prix, note ou nouveauté             | voir d'abord ce qui m'intéresse           | Livrée | [EF-CAT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-cat-01--parcourir-le-catalogue)                      |
| US-14 | Visiteur       | Appliquer un code promo                                         | payer moins cher                          | Livrée | [EF-PANIER-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-02--utiliser-un-code-promo)                |
| US-15 | Visiteur       | Choisir le mode et le pays de livraison                         | adapter le prix et le délai               | Livrée | [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total)      |
| US-16 | Visiteur       | Connaître la période de livraison avant de commander            | savoir quand je serai livré               | Livrée | [EF-PANIER-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-03--estimer-la-livraison-et-le-total)      |
| US-17 | Visiteur       | Retrouver mon panier à ma prochaine visite                      | ne pas tout recommencer                   | Livrée | [EF-PANIER-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-panier-01--gérer-son-panier)                      |
| US-18 | Client         | Annuler une commande qui n'est pas partie                       | changer d'avis                            | Livrée | [EF-SUIVI-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-02--annuler-une-commande)                    |
| US-19 | Client         | Simuler le remboursement d'un retour                            | décider si je renvoie l'article           | Livrée | [EF-SUIVI-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-03--retourner-des-articles)                  |
| US-20 | Client         | Demander un retour                                              | être remboursé                            | Livrée | [EF-SUIVI-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-03--retourner-des-articles)                  |
| US-21 | Client         | Consulter et imprimer une facture                               | garder une preuve d'achat                 | Livrée | [EF-SUIVI-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-01--consulter-ses-commandes-et-ses-factures) |
| US-22 | Client         | Payer en 3 ou 4 fois sans frais                                 | étaler la dépense                         | Livrée | [EF-PAIE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-paie-02--payer-en-3-ou-4-fois)                      |
| US-23 | Client         | Modifier mon profil et mon adresse                              | garder des informations justes            | Livrée | [EF-COMPTE-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-03--modifier-son-profil)                   |
| US-24 | Visiteur       | Lire les avis des clients                                       | juger un produit                          | Livrée | [EF-PROD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-01--consulter-une-fiche-produit)               |
| US-25 | Client         | Noter et commenter un produit                                   | partager mon expérience                   | Livrée | [EF-PROD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-02--donner-un-avis)                            |
| US-26 | Visiteur       | Accepter, refuser ou choisir mes cookies                        | contrôler mes données                     | Livrée | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--choisir-ses-cookies)                       |
| US-27 | Client         | Exporter mes données                                            | savoir ce qui est enregistré              | Livrée | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données)        |
| US-28 | Client         | Donner ou retirer mon accord pour la newsletter                 | choisir ce que je reçois                  | Livrée | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données)        |
| US-29 | Client         | Supprimer mon compte                                            | effacer mes données                       | Livrée | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--exercer-ses-droits-sur-ses-données)        |
| US-30 | Visiteur       | Lire la politique de confidentialité                            | connaître mes droits                      | Livrée | [EF-RGPD-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-03--lire-la-politique-de-confidentialité)      |
| US-31 | Visiteur       | Utiliser la boutique au clavier                                 | m'en servir sans souris                   | Livrée | [Section 11](specs/SPECIFICATIONS_FONCTIONNELLES.md#11-exigences-non-fonctionnelles-visibles)              |
| US-32 | Administrateur | Modifier le prix, le stock et la visibilité d'un produit        | tenir le catalogue à jour                 | Livrée | [EF-ADMIN-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-01--gérer-les-produits)                      |
| US-33 | Administrateur | Faire avancer une commande jusqu'à la livraison                 | informer le client                        | Livrée | [EF-ADMIN-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-02--suivre-les-commandes)                    |
| US-34 | Administrateur | Rembourser un retour                                            | terminer une demande client               | Livrée | [EF-ADMIN-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-02--suivre-les-commandes)                    |
| US-35 | Administrateur | Purger les données arrivées à échéance                          | respecter les durées de conservation      | Livrée | [EF-ADMIN-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-04--purger-les-données-anciennes)            |
| US-36 | Testeur        | Charger un scénario et réinitialiser les données                | partir d'un état connu                    | Livrée | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--préparer-un-état-de-test)                      |
| US-37 | Testeur        | Figer l'horloge et les identifiants                             | obtenir des résultats prévisibles         | Livrée | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--préparer-un-état-de-test)                      |
| US-38 | Testeur        | Simuler des lenteurs et des pannes                              | tester les cas d'erreur                   | Livrée | [EF-QA-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-02--simuler-lenteur-et-pannes)                     |
| US-39 | Testeur        | Me connecter avec un compte à problème                          | m'entraîner à trouver des défauts         | Livrée | [EF-QA-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-03--sentraîner-avec-les-comptes-à-problème)        |
| US-40 | Testeur        | Appeler les mêmes règles par une API HTTP                       | tester sans passer par l'écran            | Livrée | [Contrats d'API](specs/SPECIFICATIONS_TECHNIQUES.md#4-contrats-dapi)                                       |
| US-41 | Testeur        | Reprendre la main si l'application ne démarre pas               | ne pas rester bloqué                      | Livrée | [EF-QA-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-04--reprendre-après-un-démarrage-impossible)       |
| US-54 | Testeur        | Consulter les e-mails simulés de la boutique                    | vérifier leur contenu et leur déclencheur | Livrée | [EF-QA-06](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-06--consulter-les-e-mails-simulés)                 |
| US-55 | Testeur        | Suivre des exercices QA guidés                                  | m'entraîner avec un objectif clair        | Livrée | [EF-QA-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-05--suivre-des-exercices-qa)                       |
| US-57 | Client         | Commander à nouveau les mêmes articles                          | les racheter sans les chercher            | Livrée | [EF-SUIVI-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-suivi-04--commander-à-nouveau)                     |
| US-58 | Client         | Changer mon mot de passe                                        | protéger mon compte                       | Livrée | [EF-COMPTE-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-compte-04--changer-son-mot-de-passe)              |
| US-60 | Client         | Modifier ou supprimer mon avis                                  | corriger une erreur ou changer d'opinion  | Livrée | [EF-PROD-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-05--modifier-ou-supprimer-son-avis)            |

## P3 : confort

| ID    | En tant que    | Je veux                                                       | Afin de                    | Statut | Spécification                                                                                                  |
| ----- | -------------- | ------------------------------------------------------------- | -------------------------- | ------ | -------------------------------------------------------------------------------------------------------------- |
| US-42 | Client         | Garder des produits en favoris                                | les retrouver plus tard    | Livrée | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--gérer-ses-favoris)                               |
| US-43 | Client         | Ajouter un favori au panier                                   | l'acheter sans le chercher | Livrée | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--gérer-ses-favoris)                               |
| US-44 | Visiteur       | Comparer jusqu'à trois produits                               | choisir le plus adapté     | Livrée | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-produits)                         |
| US-45 | Visiteur       | Retrouver les produits consultés récemment                    | reprendre ma recherche     | Livrée | [EF-PROD-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-04--retrouver-les-produits-consultés-récemment)    |
| US-46 | Client         | Demander à être prévenu d'un retour en stock                  | acheter un produit épuisé  | Livrée | [EF-PROD-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prod-03--être-prévenu-dun-retour-en-stock)              |
| US-47 | Client         | Gagner des points et suivre mon niveau                        | profiter de ma fidélité    | Livrée | [EF-FID-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fid-01--gagner-et-utiliser-des-points-de-fidélité)       |
| US-48 | Client         | Payer une partie de ma commande avec mes points               | réduire le prix            | Livrée | [EF-FID-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fid-01--gagner-et-utiliser-des-points-de-fidélité)       |
| US-49 | Administrateur | Consulter les ventes sur une période                          | suivre l'activité          | Livrée | [EF-ADMIN-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-03--suivre-les-ventes-et-le-réapprovisionnement) |
| US-50 | Administrateur | Savoir quels produits réapprovisionner, et en quelle quantité | éviter les ruptures        | Livrée | [EF-ADMIN-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-admin-03--suivre-les-ventes-et-le-réapprovisionnement) |
| US-51 | Visiteur       | Afficher la boutique en français ou en anglais                | la lire dans ma langue     | Livrée | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue)                |
| US-52 | Visiteur       | Choisir un thème clair ou sombre                              | lire confortablement       | Livrée | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue)                |
| US-53 | Client         | Choisir le tri et le nombre de produits par page par défaut   | retrouver mes habitudes    | Livrée | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--régler-laffichage-et-la-langue)                |

## Évolutions proposées, à valider

Ces fonctionnalités n'existent pas dans l'application et sont gardées pour plus tard. Toutes sont réalisables sans serveur supplémentaire, dans les deux modes : dans la page et avec l'API Node.

| ID    | User story                                                                                               | Priorité suggérée | Taille |
| ----- | -------------------------------------------------------------------------------------------------------- | ----------------- | ------ |
| US-56 | [Partager une recherche par un lien](#us-56--partager-une-recherche-par-un-lien)                         | P2                | M      |
| US-59 | [Enregistrer plusieurs adresses de livraison](#us-59--enregistrer-plusieurs-adresses-de-livraison)       | P2                | M      |
| US-61 | [Créer et modifier des codes promo](#us-61--créer-et-modifier-des-codes-promo)                           | P2                | L      |
| US-62 | [Ajouter un produit au catalogue](#us-62--ajouter-un-produit-au-catalogue)                               | P3                | L      |
| US-63 | [Obtenir des suggestions pendant la recherche](#us-63--obtenir-des-suggestions-pendant-la-recherche)     | P3                | M      |
| US-64 | [Signaler une anomalie avec un ticket prérempli](#us-64--signaler-une-anomalie-avec-un-ticket-prérempli) | P3                | S      |
| US-65 | [Exporter les commandes en CSV](#us-65--exporter-les-commandes-en-csv)                                   | P3                | S      |

### US-56 : Partager une recherche par un lien

**Priorité suggérée :** P2 · **Taille :** M · **Statut :** Proposée

En tant que visiteur, je veux copier un lien qui contient ma recherche, mes filtres, mon tri et ma page, afin de la partager ou y revenir.

- **Valeur :** Aujourd'hui, les filtres ne sont pas dans l'adresse : recharger la page les efface.
- **Intérêt QA :** Valeurs limites dans l'URL, bouton « Précédent » du navigateur, valeurs invalides.
- **Impact sur vos tests Playwright :** L'adresse du catalogue change après un filtre. Un test qui la compare exactement devra être adapté.

```gherkin
# CA1
Étant donné la catégorie « Books » et le tri par prix croissant
Quand j'ouvre le lien dans un autre navigateur
Alors la même catégorie et le même tri sont appliqués

# CA2
Étant donné une recherche filtrée
Quand je recharge la page
Alors les filtres sont conservés

# CA3
Étant donné un lien avec un tri inconnu
Quand je l'ouvre
Alors le tri par défaut est appliqué, sans message d'erreur technique
```

### US-59 : Enregistrer plusieurs adresses de livraison

**Priorité suggérée :** P2 · **Taille :** M · **Statut :** Proposée

En tant que client, je veux enregistrer plusieurs adresses et en choisir une par défaut, afin de commander plus vite pour un autre lieu.

- **Valeur :** Le profil garde une seule adresse : livrer ailleurs demande de tout ressaisir.
- **Intérêt QA :** Ajout, modification et suppression, adresse par défaut, changement de pays donc de tarif, export RGPD.
- **Impact sur vos tests Playwright :** L'étape Adresse reçoit une liste de choix. Les champs et sélecteurs actuels restent en place.
- **À trancher :** Combien d'adresses au maximum ? Je propose 5.

```gherkin
# CA1
Étant donné deux adresses enregistrées, en France et en Belgique
Quand je choisis l'adresse belge à l'étape Adresse
Alors les champs sont remplis et le tarif de la Belgique est appliqué

# CA2
Étant donné une adresse supprimée
Quand je consulte une ancienne commande livrée à cette adresse
Alors l'adresse de la commande n'a pas changé
```

### US-61 : Créer et modifier des codes promo

**Priorité suggérée :** P2 · **Taille :** L · **Statut :** Proposée

En tant qu'administrateur, je veux créer un code promo avec un montant, un minimum d'achat et une date de fin, afin de lancer une offre.

- **Valeur :** Les 4 codes actuels sont fixés dans le code de l'application.
- **Intérêt QA :** Dates limites, montants négatifs, codes en double, combinaison avec les points et la livraison.
- **Impact sur vos tests Playwright :** Une section nouvelle dans l'administration. Les 4 codes actuels gardent leur comportement.
- **À trancher :** Un code peut-il être limité à un nombre d'utilisations ?

```gherkin
# CA1
Étant donné un code NOEL15 de 15 % valable jusqu'au 31 décembre
Quand un client l'applique le 31 décembre à 23:59
Alors la remise de 15 % est appliquée

# CA2
Étant donné le même code
Quand un client l'applique le 1er janvier à 00:00
Alors le message « Ce code promo a expiré. » s'affiche

# CA3
Étant donné un code qui existe déjà
Quand l'administrateur le crée à nouveau
Alors la création est refusée
```

### US-62 : Ajouter un produit au catalogue

**Priorité suggérée :** P3 · **Taille :** L · **Statut :** Proposée

En tant qu'administrateur, je veux créer un produit et corriger sa description, afin de faire évoluer la boutique.

- **Valeur :** L'administrateur modifie seulement le prix, le stock et la visibilité des produits existants.
- **Intérêt QA :** Formulaire complet, champs obligatoires, texte contenant du HTML, taux de TVA selon la catégorie.
- **Impact sur vos tests Playwright :** Un formulaire nouveau. Un catalogue de 18 produits reste la donnée de départ.
- **À trancher :** Pas d'envoi d'image : je propose un choix parmi les images existantes.

```gherkin
# CA1
Étant donné un nouveau produit de la catégorie « Books » à 20,00 €
Quand un client le met dans son panier
Alors la TVA appliquée est de 5,5 %

# CA2
Étant donné un nom de produit contenant « <b>test</b> »
Quand le produit s'affiche
Alors ce texte apparaît tel quel, sans mise en forme
```

### US-63 : Obtenir des suggestions pendant la recherche

**Priorité suggérée :** P3 · **Taille :** M · **Statut :** Proposée

En tant que visiteur, je veux voir des produits proposés pendant que je tape, afin de trouver sans finir le mot.

- **Valeur :** La recherche demande de valider le formulaire pour voir un résultat.
- **Intérêt QA :** Attente entre deux frappes, réponses dans le désordre avec `?latency=`, clavier et lecteur d'écran.
- **Impact sur vos tests Playwright :** Une liste s'affiche sous le champ de recherche. Elle peut couvrir un élément cliqué juste après la saisie.

```gherkin
# CA1
Étant donné la boutique ouverte
Quand je tape au moins 2 lettres
Alors 5 produits au maximum sont proposés

# CA2
Étant donné des suggestions affichées
Quand j'utilise la flèche du bas puis Entrée
Alors la fiche du produit choisi s'ouvre
```

### US-64 : Signaler une anomalie avec un ticket prérempli

**Priorité suggérée :** P3 · **Taille :** S · **Statut :** Proposée

En tant que testeur, je veux ouvrir un ticket GitHub déjà rempli avec la page, la version, le compte et l'horloge, afin de rédiger une fiche d'anomalie complète.

- **Valeur :** Le modèle d'anomalie existe sur GitHub, mais le contexte se recopie à la main.
- **Intérêt QA :** Exactitude du contexte, caractères spéciaux dans l'adresse, absence de donnée personnelle.
- **Impact sur vos tests Playwright :** Un lien nouveau dans la barre QA. Les parcours actuels ne changent pas.

```gherkin
# CA1
Étant donné la barre QA et une horloge figée
Quand je clique sur « Signaler une anomalie »
Alors un ticket GitHub s'ouvre avec la vue, la version, le compte et la date figée

# CA2
Étant donné un client connecté
Quand le ticket s'ouvre
Alors il ne contient ni adresse, ni e-mail, ni mot de passe
```

### US-65 : Exporter les commandes en CSV

**Priorité suggérée :** P3 · **Taille :** S · **Statut :** Proposée

En tant qu'administrateur, je veux télécharger les commandes d'une période dans un fichier CSV, afin de les analyser dans un tableur.

- **Valeur :** Les ventes se consultent à l'écran seulement.
- **Intérêt QA :** Contenu du fichier, accents, séparateurs, formules de tableur, période vide.
- **Impact sur vos tests Playwright :** Un bouton nouveau, qui déclenche un téléchargement. Les parcours actuels ne changent pas.

```gherkin
# CA1
Étant donné 3 commandes sur la période choisie
Quand j'exporte
Alors le fichier contient une ligne de titres et 3 lignes

# CA2
Étant donné un nom de client qui commence par « = »
Quand j'ouvre le fichier dans un tableur
Alors le nom s'affiche comme du texte et n'est pas calculé
```
