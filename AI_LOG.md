# AI Usage Log 


#Michelle

   Date: 07–08 October 2026
   Tool Used: ChatGPT
   Prompt: "How do I pass the user's categories and transactions between my Category, Transactions, and Home components in React, and how do import icons from lucide-react?"
   Files Affected: hydra/src/App.jsx, hydra/src/Components/category.jsx, hydra/src/Components/Transactions.jsx, hydra/src/Components/navbar.jsx
   How I Used It: I learned how to pass state and handler props down from App.jsx to my components and how to import named icons from lucide-react alongside selectable category emoji symbols.

   Date: 15 October 2026 & 19 October 2026
   Tool Used: ChatGPT
   Prompt: "How do I set up an Express backend with a local PGlite database in Node.js and create tables and API requests for Cash, Bank, and Savings accounts, categories, transactions, and budgets?"
   Files Affected: backend/database.js, backend/index.js
   How I Used It: I used the PGlite initialization syntax to set up backend/database.js and wrote the SQL tables and Express CRUD routes in
   backend/index.js, including calculating account balances from opening_balance plus income minus expenses.

    Prompt: "Can you run the app on localhost so I can test it out? When starting the backend, PGlite fails with: FATAL: could not open directory pg_notify': No such file or directory."
    What Chat gpt provided: Explained that my local backend/hydra-data folder was corrupted and missing PostgreSQL subdirectories, and that deleting hydra-
    data lets PGlite initialize a clean database.
    What I did: Deleted the corrupted hydra-data folder, added backend/hydra-data/ to .gitignore, and tested both servers on http://localhost:5173 and http://localhost:3001.


  Date: 21 October 2026
  Tool Used: ChatGPT
  Prompt: "How do I connect my React frontend to the Express backend on port 3001 using fetch without CORS errors, and map the database fields to my
  React state?"
  Files Affected: hydra/vite.config.js, hydra/src/services/hydraApi.js, hydra/src/services/mapping.js, hydra/src/App.jsx
  How I Used It: I configured the /api proxy in vite.config.js, created hydraApi.js for API requests, and wrote mapping.js to convert the backend database rows into the format used by our frontend components.

   Date: 22 October 2026
   Tool Used: ChatGPT
   Prompt: "How do I use React Router so the navbar stays visible while switching between pages (/dashboard, /accounts, /budgets, /transactions,
  /categories, /analytics, /goals, /profile), and how do I connect the savings_goals table to the backend?"
  Files Affected: hydra/src/main.jsx, hydra/src/Components/HydraLayout.jsx, hydra/src/Components/navbar.jsx, hydra/src/App.jsx, backend/database.js,backend/index.js
  How I Used It: I wrapped the app in <BrowserRouter>, created HydraLayout.jsx with <Outlet /> so the navbar stays visible across routes, and connected the Savings Goals CRUD handlers in App.jsx to /api/goals.

  Date: 22 October 2026
  Tool Used: ChatGPT
  Prompt: "Look through this codebase and review errors. Also, when I run the backend on localhost, PGlite fails with 'could not open directory pg_notify', and can you remove the default picture for a profile and leave just an icon on the dashboard and edit the README on how to run the app?"
  Files Affected: hydra/src/Components/home.jsx, hydra/src/Components/Profile.jsx, hydra/src/Components/navbar.jsx, hydra/src/Components/SavingsGoals.jsx, .gitignore, README.md
  How I Used It: I fixed the double-counted balance and Money Out calculation in home.jsx, fixed the NaN% check in SavingsGoals.jsx, replaced the default profile picture with the User icon from lucide-react, deleted the corrupted backend/hydra-data folder (and added it to .gitignore), and updated README.md with clear steps to run the backend and frontend.

   Prompt: "Look through this codebase, review errors and any merge conflicts, and help me fix the calculation bugs."
   What AI provided: Pointed out that the dashboard balance was double-counting transactions on top of the backend-calculated balance, and that NaN% appeared on savings goals when targetAmount was 0.
   What I did: Fixed the balance and Money Out calculations in home.jsx and added a target > 0 check in SavingsGoals.jsx.

  Date: 23 October 2026
   Tool Used: ChatGPT
   Prompt: "On the budgets page remove the set category budget button and when I delete a category on that page it must also delete that category on the categories page as well as update it. Also on the transactions page I want to add an income amount that updates my accounts page without asking for a category, and remove the duplicate account type text under the balance on the accounts page."
   Files Affected: hydra/src/Components/Table.jsx, hydra/src/Components/Transactions.jsx, hydra/src/Components/Accounts.jsx, hydra/src/App.jsx,hydra/src/services/mapping.js
  How I Used It: I removed the extra button on Table.jsx, synced handleUpdateBudget, handleUpdateCategory, and handleDeleteBudget in App.jsx, updated Transactions.jsx to hide the Category field when Income is selected while updating the chosen account's balance, and removed the duplicate account type badge on Accounts.jsx.

  Date: 23 October 2026
  Tool Used: ChatGPT
  Prompt: "How do I fix 'Your local changes to hydra/yarn.lock would be overwritten by merge' and 'fatal: main does not appear to be a git repository'
  when pulling? Also how do I comment in CSS and why is // not turning green inside my JSX files?"
  Files Affected: Local Git repository & code comments across .jsx and .css files
  How I Used It: I removed the conflicting local yarn.lock file, ran git pull origin main to sync my VS Code workspace, and used {/* ... */} inside JSX
  markup and /* ... */ in CSS when writing my code comments.

   Prompt: "On the transactions page I want to be able to add an income amount and it should update my accounts page depending on where the money came from. When I select income it must not ask me for a category."
  What AI provided: Showed how to hide the category dropdown when type === 'income' and send category_id: null with the chosen account_id to the backend.
  What I did: Updated Transactions.jsx and mapping.js so selecting Income hides the category field, displays +R in green, and automatically adds the amount to the chosen account on the Accounts page.


 #Ashleigh 

 ChatGPT
 
23 October 2026 — I used AI to help me troubleshoot Git pull divergence, resolve an interactive rebase on the main branch, understand how to continue after resolving conflicts, and investigate why the backend directory could not be found.


21 October 2026 — I used AI to help me correct my React code involving useState, arrays of objects, the .map() method, displaying names, and adding new names to a list.

21 October 2026 — I used AI to help me understand JavaScript and React form handling, including preventDefault(), form submissions, event handlers, and adding objects to an array in my Phonebook application.

19 October 2026 — I used AI to help me divide the development tasks for my budgeting application among four group members, covering category management, accounts, transactions, and budgets.

19 October 2026 — I used AI to help me apply a permanent background colour throughout my React application using App.css.

18 October 2026 — I used AI to help me debug and improve my React App.js code, including imports, navigation, useState, categories, transactions, and page components.

16 October 2026 — I used AI to help me modify my React account-management component by removing the “Physical cash on Hand” option without breaking the existing code.

15 October 2026 — I used AI to simplify my React profile component so that it displayed only the profile image, name, and email address.

15 October 2026 — I used AI to help me remove the “By account” button and its related code, including the pie chart, while identifying which lines needed to be deleted to avoid breaking the application.

15 October 2026 — I used AI to learn how to add a background colour to a React application.

13 October 2026 — I used AI to learn how to insert an image into my React project using Visual Studio Code.

13 October 2026 — I used AI to correct the CSS styling of my profile image, including making it circular, adjusting its width, and moving it to the right.

13 October 2026 — I used AI to learn the correct JSX syntax for adding an HTML <input> element in React.

13 October 2026 — I used AI to troubleshoot a Yarn PowerShell execution-policy error and resolve issues with my development environment.

13 October 2026 — I used AI to help me understand Git Bash and how to work with my development projects in Visual Studio Code.

13 October 2026 
Tool Used: ChatGPT
Prompt: "How do I make a bar graph in React using Recharts that groups my expenditure transactions by category, sorts them from highest to lowest amount spent in Rands (R), and gives each bar a different colour?"
 
How I Used It: I used the Recharts example to learn how <ResponsiveContainer>, <BarChart>, <XAxis>, <YAxis>, <Tooltip>, and <Cell> work. I then learnt about the useMemo logic  to filter for expenditure transactions, sum up the amounts per categoryName, sort the categories from highest to lowest so the Top Expense Category card shows at the top, and format the Y-axis and tooltip values with R.




 #Bomikha

  Date : 19 October 2026
  Tool Used : ChatGPT
  Prompt: Debug my code for the login page
  How I used the output : I looked at the output and aligned my final code with that. It did not work, and I resulted to ditching the entire login page.

  Date: 19 October 2026
  Tool Used: ChatGPT
  Prompt: Help me suggest slogans that are student friendly and establishing the brands identity
  How I used the output: I asked my team to vote on which slogan works best for our brand and after voting, I included it in the code of our welcoming page

  Date: 20 0ctober 2026
  Tool Used: ChatGPT
  Prompt: How can I integrate my welcoming component into the existing React code and connect the CSS.
  How I used the output: Following the instructions as guidlines, I was able to link everything. 

  #Xola
Date: 13 October 2026 & 14 October 2026
Tool Used: Claude
Prompt: I would like to add a percentage tracker to my savings goal tracker and add more advanced features to it
How I used the output: It expanded the code I had and made it possible to add extra savings and increased the UX design. It also added to its styling and made the function more complex and uniform. 

Date: 14 October 2026
Tool Used: DeepSeek
Prompt: My icons are not linking to each other on my home page, and my categories page so please help me fix this issue.  
How I used the output: It gave me a list of possible fixes as to what my issue might be and once, I saw the mismatch on the App.jsx and Category.jsx and fixed it. 
 
Date: 14 October 2026
Tool Used: DeepSeek
Prompt: Please help with styling this CSS file to help create an ombre effect on our background.
How I used the output: I used the styling notes it gave me and also the notes it had on my code to enhance its CSS. 

Date: 19 October 2026
Tool Used: Claude
Prompt: I would like to add a working profile picture that links to my navigation bar, please help me with an example of a working profile with added features that aligns with my current code to have this work and enhance its CSS features. 
How I used the output: It returned my current profile with added style features and made it possible to upload images from users and changed the formatting of the page.

Date: 14 October 2026
Tool Used: DeepSeek
Prompt: Please help me fix export feature on my code as it is currently not working it its intended use.
How I used the output: It alerted me to a coding issue I had in my code, and I fixed that while it also added new features to update the code for better functionality.
 
Date: 14 October 2026
Tool Used: Google AI studio
Prompt: Please populate my current application with sample data and connect it to app.
How I used the output: I connected my application to the tool, and it populated the file with dummy data and we were able to view the workings of the app before we did the backend. 
  