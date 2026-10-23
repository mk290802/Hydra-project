# AI Usage Log — Group 1G (Hydra Budgeting App)

Below is our log of how AI tools were consulted during the development of the Hydra project for debugging, syntax lookups, and learning how specific libraries work.

| Date | Tool Used | Prompt / Question Asked | File(s) Affected | How We Used / Modified the Output |
| :--- | :--- | :--- | :--- | :--- |
| 14 Oct 2026 | ChatGPT | "How to set up a local database in Node.js using @electric-sql/pglite?" | `backend/database.js` | Used the basic PGlite connection setup and wrote our own SQL `CREATE TABLE` statements for `categories`, `accounts`, `transactions`, `budgets`, and `savings_goals`. |
| 16 Oct 2026 | ChatGPT | "How do I calculate an account balance in SQL by adding income transactions and subtracting expense transactions from opening_balance?" | `backend/index.js` | Used the `COALESCE` and `SUM(CASE WHEN ...)` pattern in `GET /api/accounts` and `PUT /api/accounts/:id` so the database calculates account balances accurately. |
| 18 Oct 2026 | ChatGPT | "How to make a responsive bar chart in React using Recharts?" | `hydra/src/Components/Bargraph.jsx` | Checked how `<ResponsiveContainer>`, `<BarChart>`, `<XAxis>`, and `<Tooltip>` work, then adapted it to group and sort our expenditure transactions by category. |
| 20 Oct 2026 | ChatGPT | "How to export a table to PDF in React using jspdf and jspdf-autotable?" | `hydra/src/Components/Transactions.jsx` | Used the `autoTable` example to create `handleExportPDF()` and customized the table headers and columns to match our transaction fields. |
| 21 Oct 2026 | ChatGPT | "How to connect Vite React frontend to an Express backend on port 3001 without CORS errors?" | `hydra/vite.config.js`, `backend/index.js` | Added the `/api` proxy in `vite.config.js` and CORS headers in `backend/index.js` so frontend `fetch` calls work smoothly on localhost. |
| 22 Oct 2026 | ChatGPT | "PGlite error: could not open directory pg_notify when starting Node server" | `backend/` | Found out that the local `hydra-data` folder had corrupted/missing subdirectories, deleted `hydra-data` so PGlite could create a fresh database, and added `backend/hydra-data/` to `.gitignore`. |
| 23 Oct 2026 | ChatGPT | "How to keep categories state and budgets state synced when updating or deleting from either page in React?" | `hydra/src/App.jsx`, `hydra/src/Components/Table.jsx` | Updated `handleUpdateCategory`, `handleUpdateBudget`, and `handleDeleteBudget` so changes on the Budgets table also update the Categories page. |
