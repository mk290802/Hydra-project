

# Hydra – Student Personal Finance Management App

**Hydra** is a personal finance management web application designed specifically for university students. It was developed to address the challenges students face when managing their finances in a university environment, including tracking daily expenses, managing allowances, budgeting and monitoring savings.

The project was developed as a university group project at Stellenbosch University.

## The Problem

University students often have to manage limited financial resources while balancing academic expenses, accommodation, food, transport and everyday spending. Keeping track of where money goes and ensuring that spending stays within a budget can be challenging.

We identified an opportunity to develop a simple, centralised platform that would help students understand their spending habits, manage their money and make more informed financial decisions.

## Key Features

- **Dashboard:** View an overview of personal finances.
- **Account Management:** Manage Bank, Cash and Savings accounts.
- **Transaction Management:** Record and manage income and expenses.
- **Budget Management:** Create monthly budgets and monitor spending.
- **Categories:** Organise transactions into spending categories.
- **Analytics:** Visualise spending patterns through charts and financial summaries.
- **Savings Goals:** Set savings targets and monitor progress.
- **Profile Management:** Manage personal profile information and application data.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development and user interface |
| Vite | Frontend development environment |
| JavaScript | Application functionality |
| Node.js | Backend runtime |
| Express.js | REST API development |
| PGlite (PostgreSQL) | Database management and data persistence |
| Git & GitHub | Version control and team collaboration |

## My Contribution

I served as the project lead, with my main technical contribution focusing on backend development and frontend-backend integration.

My responsibilities included:

- Working on the backend API using Node.js and Express.
- Working with the PGlite PostgreSQL database to store and retrieve application data.
- Supporting database operations for accounts, categories, budgets, transactions and savings goals.
- Integrating the frontend with backend API endpoints to ensure information entered through the application was processed and retrieved correctly.
- Testing data persistence and checking that changes made through the application were reflected correctly in the database and user interface.
- Troubleshooting API responses, data retrieval issues and inconsistencies between the frontend and backend.

## Technical Challenges and Problem-Solving

One of the main challenges was ensuring that the frontend and backend communicated correctly and that financial information was consistently stored and displayed.

During integration, we encountered situations where the backend responded to requests but the expected information was not appearing on the frontend.

I investigated these issues by examining API responses, checking database operations and reviewing how data was being retrieved and displayed. We also configured a Vite proxy to route API requests to the backend server.

Working through these challenges strengthened my understanding of REST APIs, database operations, data persistence, application testing and debugging.

## Running the Application Locally

**Prerequisites:** Node.js and npm.

**1. Clone the repository**

```bash
git clone https://github.com/mk290802/Hydra-project.git
```

**2. Start the backend**

Open a terminal:

```bash
cd Hydra-project/backend
npm install
node index.js
```

The backend runs on port 3001.

**3. Start the frontend**

Open a second terminal:

```bash
cd Hydra-project/hydra
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Project Context

Hydra was developed collaboratively, using Git and GitHub for version control and branch management. The project involved identifying user needs, planning application features, developing the frontend and backend, integrating components, testing functionality and troubleshooting issues.

**Project Type:** University Group Project  
**Focus:** Personal Finance Management, Backend Development, Database Management and Full-Stack Integration.
