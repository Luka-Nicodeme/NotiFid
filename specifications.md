# Cahier des charges — NotiFid
**Plateforme de cartes de fidélité virtuelles pour commerces de proximité**

*Version : 0.1 — Date : 22/07/2026 — Rédigé par : Luka et Antoine*

---

## 1. Contexte et objectifs

### 1.1 Contexte
> Les petits commerces de Lille utilisent encore des cartes de fidélité papier, faciles à perdre, coûteuses à imprimer, et sans aucune donnée exploitable pour le commerçant. Les seules alternatives sur le marché coutent très cher et ne sont pas accésibles aux petits commerces.

- Ville / zone ciblée : Lille
- Nombre de commerces potentiellement intéressés (estimation) : 
- Problème actuel identifié : Coût, Facile à perdre, gestion du stock, empreinte écologique, manque de visibilité.

### 1.2 Objectifs du projet
- Objectif principal : Creer des cartes de fidélité virtuelles à moindre coût.
- Objectifs secondaires :
  - [ ] Avoir des avantages par rapport à la carte papier.
  - [ ] 
  - [ ] 

### 1.3 Objectifs commerciaux (pour vous, la société)
- Nombre de commerces clients visé à 6 mois / 1 an : 1 suffit, cout moyen de 10$/mois -> moins que le cout d'un abonnement.
- Modèle de revenus envisagé (voir section 7) :

---

## 2. Présentation du projet

**Virtualiser les cartes de fidélités avec un système de tampons ou de points et y ajouter des avantages comme des notifications push pour le commercant et des notifications silencieuses par rapport à des points gps.

### 2.1 Périmètre inclus
- carte démat, avec possibilité de qr code, code barre classique, nfc.
- sytème de point ou tampons et de récompense.
- notifications push

### 2.2 Périmètre exclu (ce que le projet NE fera PAS, au moins dans un premier temps)
- Tableau de bord simple (nombre de clients, statistiques de passage...)

---

## 3. Utilisateurs cibles

### 3.1 Les commerçants
- Profil type : Petits commerces avec des cartes de fidélité.
- Besoins principaux :
  - [ ] Créer et paramétrer un programme de fidélité adaptatif selon le commerce (ex : 1 point par euro, 10e achat offert...)
  - [ ] Tableau de bord simple (nombre de clients, statistiques de passage...)
  - [ ] Notifier ses clients (promo, nouveauté)
  - [ ] Autre : 

### 3.2 Les clients finaux (consommateurs)
- Profil type : Clients des commerces
- Besoins principaux :
  - [ ] Une seule appli/carte pour tous les commerces du réseau
  - [ ] Voir ses points/avantages en temps réel
  - [ ] Recevoir des notifications de ses commerces favoris
  - [ ] Touche énormément les jeunes qui se baladent souvent qu'avec un téléphone.

---

## 4. Fonctionnalités attendues

Classez chaque fonctionnalité par priorité : **P1 = indispensable (MVP)**, **P2 = important**, **P3 = bonus / plus tard**.

| # | Fonctionnalité | Description | Priorité |
|---|---|---|---|
| 1 | Accès à l'api | Web app avec système de connexion etc... | P1 |
| 2 | Création de compte client | Inscription simple (email, QR code) | P1 |
| 3 | Attribution de points / tampons | Le commerçant valide un passage (QR code, code, NFC...) | P1 |
| 4 | Consultation du solde de points | Le client voit ses avantages | P1 |
| 5 | Notifications / promotions | Envoi de messages aux clients | P2 |
| 6 | Tableau de bord statistiques commerçant | Fréquentation, CA généré par la fidélité... | P3 |
| 7 | Géolocalisation des commerces partenaires | Carte des commerces du réseau | P2 |
| 8 | Programme de parrainage | Client parraine un autre client | P3 |
| 9 | Système d'emailing | Envoi de mail pour les nouveautées etc... | P3 |
| 10 | [à compléter] | | |

### 4.1 Comment le commerçant valide un point (à trancher — c'est une décision clé)
- [ ] QR code/code barre du client, scanné par le commerçant
- [ ] Code à plusieurs chiffres saisi par le commerçant
- [ ] Carte NFC
--> Au choix

---

## 5. Exigences techniques

### 5.1 Plateformes
- [ ] Application web (accessible sans téléchargement — souvent le meilleur premier choix pour un MVP)
- [ ] Interface web dédiée aux commerçants (back-office)

### 5.2 Intégrations envisagées
- SMS / Email (notifications)
- récompenses automatiques

### 5.3 Hébergement et sécurité
- Données personnelles collectées : 
- Conformité RGPD : obligatoire dès que vous stockez des données clients (email, téléphone, historique d'achats). À prévoir dès le départ.

---

## 6. Contraintes du projet

### 6.1 Contraintes budgétaires
- Budget de développement disponible : 100$/personne soit 200$
- Budget marketing / lancement : 200$

### 6.2 Contraintes de délai
- Date de lancement souhaitée : N/A
- Événements clés (ex : lancement pour la période de Noël, un marché local...) : 

### 6.3 Contraintes légales
- Statut juridique de la société envisagé : SAS
- RGPD, CGU/CGV à prévoir : 

### 6.4 Contraintes techniques / ressources
- Compétences en interne (développement, design...) : Nous
- Recours à un prestataire externe : Pour l'instant non

---

## 7. Modèle économique

Comment la société génère des revenus :
- [ ] Abonnement mensuel/annuel payé par les commerçants
- [ ] Frais de mise en place : a voir

Grille tarifaire envisagée (même provisoire) :

| Offre | Prix | Fonctionnalités incluses |
|Abonnement de base|10$|Carte virtuelles, notif push, 1 notif géolocalisée sur le commerce|
|abonnement avec options|15$ ~ 100$|Carte virtuelles, notif push, 1 notif géolocalisée sur le commerce et 9 autres sur des points gps au choix, émailing|

---

## 8. Planning prévisionnel

| Phase | Description | Durée estimée | Échéance |
|---|---|---|---|
| 1 | Finalisation du cahier des charges | | |
| 2 | Choix technique / prestataire | | |
| 3 | Développement du MVP | | |
| 4 | Tests avec quelques commerces pilotes | | |
| 5 | Lancement officiel | | |

---

## 9. Critères de succès

Comment saurez-vous que le projet fonctionne ?
- Nombre de commerces inscrits à [date] : 
- Nombre de clients actifs à [date] : 
- Taux de rétention (clients qui reviennent) : 
- Autre indicateur : 

---

## 10. Logo

- Bulle de texte avec à l'intérieur le nom "NotiFid" et en remplaçant une lettre par une cloche.

## 11. Annexes

- Personnes à contacter / associés du projet : Luka Nicodème / Antoine Bollen
- Commerces déjà identifiés comme intéressés :
- Concurrents / solutions existantes étudiées (ex : Fidme, Kandbaz, Fidelium...) :

---

### Notes pour la suite