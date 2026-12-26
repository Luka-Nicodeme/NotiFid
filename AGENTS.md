# NotiFid

NotiFid gère des cartes de fidélité pour plusieurs commerçants. Le dépôt utilise React, Vite, npm et Supabase. Réponds en français et explique les choix qui changent le comportement de l’application ou les droits d’accès.

## Périmètre et documents de référence

Le dépôt accueille la vitrine React de `notifid.fr` et la configuration du back-end dans `supabase/`. La vitrine renvoie vers `app.notifid.fr`. L’emplacement du code de l’application commerçant reste à confirmer avant d’en créer la structure. Le front-end présente les données et soumet les demandes. Le serveur vérifie les droits et applique les règles de fidélité.

| Question | Où vérifier |
| --- | --- |
| Quel besoin a été validé ? | `specifications.md` et décisions explicites de l’équipe |
| Quelles conventions pour la vitrine ? | `CONTEXT_L.md` et composants existants |
| Comment lancer le projet ? | `README.md`, puis scripts et dépendances réels de `package.json` |
| Quel schéma est prévu ou déployé ? | Fichiers de `supabase/migrations/`, puis historique et métadonnées de la cible |
| Quelles consignes appliquer au dépôt ? | Ce fichier et les instructions applicables au répertoire concerné |

Une valeur affichée dans le code décrit le comportement actuel. En cas de divergence avec les documents, indique les sources concernées et demande une décision avant de modifier un tarif, une offre ou un engagement commercial.

## Avant de modifier le dépôt

- Vérifie la branche et les changements en cours avec `git status --short --branch`. Préserve les travaux des autres contributeurs et limite les modifications au périmètre demandé.
- Distingue les décisions validées des hypothèses. Avant de fixer le schéma, clarifie les questions pertinentes pour la tâche, notamment l’identité des clients entre commerces, le nombre de programmes et de cartes, les rôles, le cumul, l’expiration et l’utilisation des récompenses.
- Si la demande porte sur une analyse ou un modèle, présente les hypothèses, les cardinalités et les règles à valider. Attends une demande d’implémentation avant de créer des migrations.
- Utilise les guides `supabase` et `supabase-postgres-best-practices` lorsqu’ils sont disponibles et pertinents.

## Environnements et accès

- Par défaut, développe et teste sur la base locale du dépôt avec des données fictives. Vérifie la cible avant toute écriture. Utilise `supabase-local` pour l’inspection ou les tests locaux.
- Le serveur MCP `supabase-remote` vise le projet partagé `notifid-dev`. Utilise-le en lecture seule et limite les requêtes aux métadonnées nécessaires. Si le local est indisponible, signale-le sans basculer les tests sur le distant.
- La CLI, les connexions SQL directes et les API ont leurs propres droits. Toute écriture distante nécessite une demande explicite couvrant la cible et l’opération. Avant un déploiement, énumère les migrations concernées, les risques et la procédure de récupération.
- Ne réinitialise pas une base contenant du travail à conserver. Avant une opération destructive, précise ce qui sera perdu et vérifie que cette perte est autorisée.

## Modifications de la base

1. Examine les migrations existantes et l’état local. Utilise la CLI du projet via `npx supabase`. Consulte l’aide de la version installée si une option est incertaine.
2. Écris d’abord le SQL dans une migration versionnée, avant toute application locale. Cette convention de NotiFid prévaut sur les guides qui proposent de modifier le schéma dans Studio ou via MCP puis de générer un diff. Crée le fichier avec `npx supabase migration new nom_explicite`. Conserve dans `supabase/migrations/` tout changement durable de structure, de privilèges, de politiques RLS, de fonctions ou de triggers. Corrige une migration déjà partagée ou déployée par une nouvelle migration.
3. Utilise des noms SQL en `snake_case`. Qualifie les objets par leur schéma. Traduis les invariants validés en contraintes. Justifie les suppressions en cascade et les index selon les usages.
4. Applique les migrations en attente à la base locale avec `npx supabase migration up` après vérification de la cible. Vérifie le résultat et teste aussi la reconstruction sur une instance locale jetable lorsque c’est possible.
5. Conserve les tests SQL dans `supabase/tests/`. Réserve `supabase/seed.sql` à des exemples fictifs reproductibles.

## Accès aux données et fidélité

- Définis les privilèges minimaux et active la sécurité au niveau des lignes (RLS) sur chaque table exposée à l’API. Vérifie aussi les vues, les fonctions et les accès Storage concernés. Une restriction dans React ne suffit pas.
- Déduis les droits de l’identité authentifiée et des affiliations vérifiées côté serveur. Un identifiant de commerçant fourni par le navigateur ne prouve aucun droit.
- Pour chaque opération concernée, teste un cas autorisé, un utilisateur non connecté et un membre d’un autre commerce. Vérifie qu’un membre du commerce A ne peut ni consulter ni modifier les données privées de B. Exécute ces tests avec les rôles applicatifs réels.
- Le navigateur ne fixe jamais le solde. Le serveur autorise chaque mouvement, applique les règles validées et enregistre le mouvement et son effet dans une même transaction. Préserve une trace de l’opération sans journaliser de secrets.
- Teste au minimum le renvoi de la même opération (un seul mouvement), deux opérations distinctes simultanées (aucune mise à jour perdue) et un refus (solde et historique des mouvements inchangés).
- Limite les données collectées à celles qui servent les usages validés. Avant d’ajouter des données personnelles, clarifie les accès, la conservation, l’export et la suppression. Pour les notifications, vérifie les préférences et autorisations du destinataire.

## Secrets et intégrations Wallet

- Garde la signature Apple Wallet et les identifiants privés Google Wallet côté serveur. Ne place aucune clé privée, clé Supabase secrète ou `service_role` dans React, `public/`, les variables `VITE_*`, Git, les journaux ou les réponses.
- Documente les variables nécessaires dans `.env.example` avec des valeurs fictives. Masque les secrets et les données personnelles dans les diagnostics.
- Utilise des données et des destinataires de test. Vérifie la cible avant toute émission de carte ou notification réelle.

## Vérification et livraison

- Pour chaque comportement ajouté, prépare un test qui reproduit le besoin. Vérifie les scripts disponibles dans `package.json`. Distingue les tests unitaires, SQL/RLS, d’intégration et de parcours. Si l’outillage manque, indique les vérifications manuelles réalisées et les limites. Garde l’objectif de couverture de 80 % et indique « non mesurée » en l’absence de rapport.
- Pour une modification du front-end ou des dépendances, lance `npm run build` et vérifie le parcours concerné. Si les dépendances changent, lance aussi `npm audit` et `npm audit --omit=dev`. Examine les corrections proposées avant de les appliquer.
- Vérifie `git diff --check` et `git status --short`. Avant un commit, examine aussi `git diff --cached --check` et `git diff --cached`, y compris les nouveaux fichiers ajoutés. Résume les fichiers modifiés, les tests exécutés, leurs résultats et les contrôles restant à faire. Distingue clairement les effets locaux et distants.
- Effectue un commit, un push ou un déploiement uniquement lorsque la demande le prévoit. Ne publie pas les changements sans rapport avec la tâche.
