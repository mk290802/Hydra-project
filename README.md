# Hydra Budgeting App (Group 1G)

Hydra is our group budgeting web application built for students to track their bank/cash/savings accounts, monthly category budgets, income and expense transactions, spending analytics, and savings goals.

## Tech Stack
- **Frontend**: React 19, Vite, React Router, Recharts, Lucide Icons, jsPDF (`hydra/`)
- **Backend**: Node.js, Express, PGlite embedded PostgreSQL database (`backend/`)

---

## How to Run the App (From a Clean Checkout)

You will need **Node.js** installed and **two terminals** open at the same time (one for the backend server and one for the frontend).

### 1. Start the Backend Server
Open a terminal in the root project folder and run:

```sh
cd backend
npm install
node index.js
```

Wait until you see:
`Hydra backend is running on port 3001`
*(PGlite automatically creates and initializes the local database tables in `backend/hydra-data` on startup, so no manual database seeding is needed.)*

### 2. Start the Frontend Server
Open a **second terminal** in the root project folder and run:

```sh
cd hydra
npm install
npm run dev
```
*(Alternatively, after installing packages, you can also run `npm run dev` directly from the root folder.)*

### 3. Open the Application
Open the local URL shown in your terminal (usually **[http://localhost:5173](http://localhost:5173)**) in your browser.

---

## Process Writeup

We split the project across separate feature branches before bringing everything together on `main`:
- **Frontend Pages & Components**: Team members worked on different views in parallel (such as the welcome/onboarding screen on `welcoming`, the dashboard and navigation layout, the analytics bar graph on `bargraph`, and the savings goals/profile pages on `page5,7`).
- **Backend & Database (`backend-stuff`)**: We built the Express REST API (`backend/index.js`) and set up PGlite (`backend/database.js`) so the app could run with a real SQL database locally without requiring external PostgreSQL server setup.
- **Integration (`connect-backend` & `main`)**: Once the individual pages and API routes were working, we connected the React state in `App.jsx` to the backend endpoints using `hydraApi.js` and `mapping.js`, resolved merge conflicts, and tested the full user flow together.

---

## Deviations from Initial Plan & User Stories

While building and testing the app, we made a few practical adjustments from our initial user stories and early design:

1. **Monthly Budgets instead of Weekly Monitoring (User Story 1)**:
   - *Initial plan*: Monitor weekly allowance spending.
   - *What we built*: We implemented budgets on a **monthly** cycle per category (since student allowances and bursaries are usually paid monthly), while still recording exact dates on every transaction so users can check what they spent on any day or week.
2. **Syncing Categories and Budgets Together**:
   - *Initial plan*: Have separate forms to create categories on the Categories page and set category budgets on the Budgets page.
   - *What we built*: Having two separate creation buttons caused confusion, so we removed the extra "Set Category Budget" button on the Budgets page. Now, expenditure categories added on the Categories page automatically appear on the Budgets page, and editing or deleting a category on the Budgets page updates or deletes it on the Categories page too.
3. **Income Transactions Without Categories**:
   - *Initial plan*: Every transaction was tied to an expense category.
   - *What we built*: Since categories only apply to expenses, we updated the Transactions form so that selecting **Income** hides the category selector and directly adds the income amount to the selected account's balance (Bank, Cash, or Savings).
4. **Simplified Onboarding Instead of Full Password Login**:
   - *Initial plan*: We initially explored a login screen (`login` branch).
   - *What we built*: Because the app runs locally for a single student user per database instance, we replaced full authentication with a simpler welcome onboarding screen where the user sets their name and can manage or reset their profile and data from the Profile page.
