# TP 16 : Projet React avec GraphQL et Apollo Client (`gestion-comptes`)

> **Cours :** Architecture Microservices : Conception, Déploiement et Orchestration  
> **Auteur :** Moad Moussaoui

---

## 🎯 Objectifs du TP

1. Initialiser une application frontend **React** avec **Apollo Client** (`@apollo/client`, `graphql`) et **Tailwind CSS**.
2. Configurer `ApolloClient` (`src/apollo/client.js`) avec `createHttpLink` vers `/graphql` (proxifié vers le backend Spring Boot GraphQL du TP 15 sur le port `8082`) et `InMemoryCache`.
3. Organiser proprement les définitions GraphQL dans `src/graphql/` (`queries.js`, `mutations.js`, `types.js`, `interfaces.ts`).
4. Développer les composants React : `CreateCompte`, `CompteList`, `TransactionForm` et `TransactionList`.
5. Intégrer l'ensemble dans `App.js` avec `<ApolloProvider client={client}>`.

---

## 📸 Interface Utilisateur

![Interface React Apollo Client](docs/images/01-react-apollo-ui.png)

---

## 📁 Structure du Projet

```text
Tp16-cours2/
├── package.json
├── tailwind.config.js
├── public/index.html
├── docs/images/01-react-apollo-ui.png
└── src/
    ├── App.js
    ├── index.css
    ├── apollo/
    │   └── client.js
    ├── graphql/
    │   ├── interfaces.ts
    │   ├── mutations.js
    │   ├── queries.js
    │   └── types.js
    └── components/
        ├── CompteList.js
        ├── CreateCompte.js
        ├── TransactionForm.js
        └── TransactionList.js
```

---

## 🚀 Exécution

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer l'application React (port 3000)
# (Assurez-vous que le backend GraphQL du TP 15 tourne sur le port 8082)
npm start

# 3. Build de production
npm run build
```
