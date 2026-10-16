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
}

module.exports = { db, createTables }



