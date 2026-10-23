<<<<<<< HEAD
 Hydra Budgeting App (Group 1G)
=======
cd# Hydra Budgeting App
>>>>>>> a11b90c (structure change)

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



# Differences from our initial BRD

 1.  Original: Monitor weekly allowance spending:
     What we changed: We implemented budgets on a monthly basis , while still recording exact dates on every transaction so users can check what they spent on         any day or week. Thats why there is not a button for it
 2. Welcome page instead of Full Password Login:
    We initially tried to do  a login screen.We failed to integrate it into our app and make it work so we decided to remove it, we replaced full authentication      with a simpler welcome  screen where the user sets their name and can manage or reset their profile and data from the Profile page.
    3. We changed the color because we struggle to get a ombre effect and thought a solid colour would be better. 
    
