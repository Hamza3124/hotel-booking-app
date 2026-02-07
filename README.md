# 🏨 Hotel Booking App

Une application mobile de réservation d'hôtel développée avec React Native et Expo.

## 📱 Description

Cette application permet aux utilisateurs de :
- Réserver des chambres d'hôtel
- Consulter les menus du restaurant
- Passer des commandes
- Gérer leurs réservations et commandes

## 🚀 Fonctionnalités

### 🏠 Réservation de chambres
- Consultation des chambres disponibles
- Filtrage par dates
- Détails complets des chambres
- Système de réservation avec confirmation

### 🍽️ Service Restaurant
- Menu complet avec catégories (Plats, Boissons, Desserts)
- Ajout d'articles au panier
- Gestion du panier en temps réel
- Validation des commandes

### 👤 Gestion du compte
- Inscription et connexion des utilisateurs
- Profil utilisateur
- Historique des réservations
- Historique des commandes

## 🛠️ Stack Technique

- **Frontend** : React Native
- **Framework** : Expo
- **Navigation** : React Navigation
- **Base de données** : SQLite (expo-sqlite)
- **Gestion d'état** : React Context (AuthContext, CartContext)
- **Stockage** : AsyncStorage
- **Icones** : Expo Vector Icons (Ionicons)

## 📁 Structure du Projet

```
Hotel/
├── App.js                 # Point d'entrée principal
├── index.js              # Enregistrement de l'app
├── context/              # Contextes React
│   ├── AuthContext.js    # Gestion de l'authentification
│   └── CartContext.js    # Gestion du panier
├── database/             # Base de données
│   └── database.js       # Configuration et fonctions DB
├── screens/              # Écrans de l'application
│   ├── HomeScreen.js     # Accueil et recherche
│   ├── LoginScreen.js    # Connexion
│   ├── RegisterScreen.js # Inscription
│   ├── RoomListScreen.js # Liste des chambres
│   ├── RoomDetailsScreen.js # Détails chambre
│   ├── BookingSummaryScreen.js # Récapitulatif réservation
│   ├── MenuScreen.js     # Menu restaurant
│   ├── CartScreen.js     # Panier
│   ├── MyBookingsScreen.js # Mes réservations
│   ├── MyOrdersScreen.js # Mes commandes
│   └── ProfileScreen.js  # Profil utilisateur
├── assets/               # Images et ressources
├── package.json          # Dépendances
└── README.md            # Documentation
```

## 🗄️ Base de Données

L'application utilise une base de données SQLite avec les tables suivantes :

- **users** : Informations des utilisateurs
- **rooms** : Chambres disponibles
- **bookings** : Réservations des chambres
- **menu_items** : Articles du menu restaurant
- **orders** : Commandes des clients
- **order_items** : Détails des commandes

## 📦 Installation

1. Clonez ce dépôt :
```bash
git clone https://github.com/votre-username/hotel-booking-app.git
cd hotel-booking-app
```

2. Installez les dépendances :
```bash
npm install
# ou
yarn install
```

3. Lancez l'application :
```bash
npm start
# ou
yarn start
```

4. Scannez le QR code avec l'application Expo Go sur votre téléphone

## 🔧 Configuration

Assurez-vous d'avoir :
- Node.js installé
- Expo CLI : `npm install -g expo-cli`
- L'application Expo Go sur votre smartphone

## 🎯 Utilisation

1. **Première utilisation** : Créez un compte ou connectez-vous
2. **Réserver une chambre** : Choisissez vos dates et sélectionnez une chambre
3. **Commander au restaurant** : Parcourez le menu et ajoutez des articles au panier
4. **Suivre vos réservations** : Consultez votre historique dans l'onglet "Mes Réservations"

## 🤝 Auteur

Développé par Hamza - Projet de réservation d'hôtel mobile

## 📄 Licence

Ce projet est sous licence MIT.

---

**Note** : Ce projet utilise des images depuis Unsplash pour la démonstration.
