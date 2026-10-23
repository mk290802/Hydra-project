

# How to Run the App 

# 1. Start the Backend Server
Open a terminal in the root project folder and run:

cd backend
npm install
node index.js

If you see this it means its working:
`Hydra backend is running on port 3001`


# 2. Start the Frontend Server
Open a second terminal  and run:


cd hydra
npm install
npm run dev

# Process Writeup
 We started by discussing the main financial challenges students face, such as managing a monthly allowance, keeping track of money across different accounts, identifying which categories take up the most spending, and saving toward future goals. Based on our user stories, we planned the main pages needed for Hydra: a Welcome screen, Dashboard, Accounts, Categories, Budgets, Transactions, Analytics, Savings Goals, and Profile.

 Task Division

  To work effectively as a group without overwriting one another's work, we divided the application into smaller tasks and worked on separate branches.Some group members focused on the frontend pages, styling, and charts, while others focused on the backend server, database setup, and connecting the API routes to the user interface.

 Frontend Development

  We developed the user interface using React and Vite. Each page was created as a separate component so that users could view their financial summary on the Dashboard, manage their Bank, Cash, and Savings balances on the Accounts page, create spending categories and monthly budgets, log income and expense transactions, view a category spending bar graph on the Analytics page, and track progress toward Savings Goals. We also used React Router so the navigation bar remained visible while moving between pages.

 Backend Development

  For the backend, we built a REST API using Node.js and Express running on port 3001. We created routes to handle creating, reading, updating, and deleting accounts, categories, budgets, transactions, and savings goals, as well as calculating account balances and spending totals.

 Database Setup

  We used PGlite to run an embedded PostgreSQL database locally inside the project. When the backend server starts, it automatically creates the required tables (categories, accounts, transactions, budgets, and savings_goals) so that all tables are ready before the application starts working with the data.

Connecting the Frontend and Backend

  One of the main parts of the project was connecting the frontend to the backend. We needed to make sure that information entered or requested through the interface could be processed by the backend and stored in the database.
  We configured the Vite proxy to forward requests beginning with /api to the backend running on port 3001. This allowed the frontend to communicate with the backend during development.
  We encountered issues during this process, including situations where the backend was responding but the frontend was not displaying the expected information. To investigate this, we checked the API responses, database operations, and frontend code to identify where the problem was occurring.

Testing and Debugging

  Throughout the development process, we tested different parts of the application and fixed problems as they came up. We checked whether the backend was running correctly, whether API requests returned the expected information, and whether the frontend displayed that information properly.
  We also encountered issues with installing dependencies and running the development server. These required us to check our project setup, install the necessary packages, and make sure commands were executed from the correct directory.
  Working through these issues helped us understand the importance of checking each part of the application instead of assuming that the problem was always in the frontend or backend.

  Team Collaboration

  We used Git and GitHub to manage our code and work on different parts of the project. Branches allowed us to make changes separately before bringing them together in the main branch.
  During integration, we had to make sure that changes made by different group members worked together correctly. This sometimes involved switching ranches, pulling updates, and checking that the application still worked after changes were combined.
  This process showed us the importance of communicating with one another and keeping the code organised when working on a group project.


  Challenges and Solutions

  Some of the main challenges we experienced were connecting the frontend to the backend, getting data to display correctly, setting up the development
  environment, and combining code from different branches.
  We worked through these issues by checking the relevant files, reviewing error messages, testing API responses, and correcting configuration or code problems where necessary.
  These challenges helped us understand how the different parts of a web application depend on one another and why testing is important throughout development.



# Differences from our initial BRD

 1.  Original: Monitor weekly allowance spending:
     What we changed: We implemented budgets on a monthly basis , while still recording exact dates on every transaction so users can check what they spent on         any day or week. Thats why there is not a button for it
 2. Welcome page instead of Full Password Login:
    We initially tried to do  a login screen.We failed to integrate it into our app and make it work so we decided to remove it, we replaced full authentication      with a simpler welcome  screen where the user sets their name and can manage or reset their profile and data from the Profile page.
    3. We changed the color because we struggle to get a ombre effect and thought a solid colour would be better. 
    
