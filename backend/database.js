// creating a database file 
const {PGlite} = require('@electric-sql/pglite')
const db = new PGlite('./hydra-data')


// creating categories tables 
async function createTables() {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      budget NUMERIC NOT NULL DEFAULT 0,
      spent NUMERIC NOT NULL DEFAULT 0
    );
  `)

// creating a table that stores transactions entered by the user 
  await db.exec(`
    CREATE TABLE IF NOT EXISTS transactions(
    id SERIAL PRIMARY KeyboardEvent,
    type TEXT NOT null,
    amount NUMERIC NOT null,
  
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    category_id INTEGER REFERENCES categories(id)
    );
    `)
}

module.exports = { db, createTables }



