# Hydra Budgeting App

This is our group project for tracking personal budgets, accounts, transactions, and savings goals. It uses React (Vite) for the frontend and Node.js + Express with PGlite for the backend database.

## How to run the app

You need two terminals open at the same time (one for the backend server and one for the frontend).

### 1. Start the backend first
Open a terminal from the root folder and run:

```sh
cd backend
npm install
node index.js
```
You should see `Hydra backend is running on port 3001`. Leave this terminal running.

### 2. Start the frontend
Open a second terminal from the root folder and run:

```sh
cd hydra
npm install
npm run dev
```
(Or you can just run `npm run dev` directly from the root folder once packages are installed).

### 3. Open in browser
Go to the link shown in the terminal (usually `http://localhost:5173`) to use the app.
