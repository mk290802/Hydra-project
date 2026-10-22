

const { PGlite } = require('@electric-sql/pglite')
const db = new PGlite('./hydra-data')



  // Creating the categories SQL table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      budget NUMERIC NOT NULL DEFAULT 0,
      spent NUMERIC NOT NULL DEFAULT 0,
      symbol TEXT NOT NULL DEFAULT '🏷️',
      color TEXT NOT NULL DEFAULT '#3b82f6'
    );
  `)

  // Add the new columns to existing databases, if needed
  await db.exec(`
    ALTER TABLE categories
    ADD COLUMN IF NOT EXISTS symbol TEXT NOT NULL DEFAULT '🏷️';
  `)

  await db.exec(`
    ALTER TABLE categories
    ADD COLUMN IF NOT EXISTS color TEXT NOT NULL DEFAULT '#3b82f6';
  `)



  // creating an accounts table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS accounts (
      id SERIAL PRIMARY KEY,
      type TEXT NOT NULL CHECK (type IN ('Bank', 'Cash', 'Savings')),
      opening_balance NUMERIC NOT NULL DEFAULT 0
    );
  `)

  // removing the  name an existing database
  await db.exec(`
    ALTER TABLE accounts
    DROP COLUMN IF EXISTS name;
  `)

  // adding the account type constraint to an existing database
  await db.exec(`
    ALTER TABLE accounts
    DROP CONSTRAINT IF EXISTS accounts_type_check;
  `)

  await db.exec(`
    ALTER TABLE accounts
    ADD CONSTRAINT accounts_type_check
    CHECK (type IN ('Bank', 'Cash', 'Savings'));
  `)


  // creating a transactions table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS transactions (
      id SERIAL PRIMARY KEY,
      type TEXT NOT NULL,
      amount NUMERIC NOT NULL,
      date DATE NOT NULL DEFAULT CURRENT_DATE,
      category_id INTEGER REFERENCES categories(id),
      description TEXT NOT NULL DEFAULT '',
      account_id INTEGER REFERENCES accounts(id)
    );
  `)

  //  adding  missing fields to an existing database
  await db.exec(`
    ALTER TABLE transactions
    ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT '';
  `)

  await db.exec(`
    ALTER TABLE transactions
    ADD COLUMN IF NOT EXISTS account_id INTEGER REFERENCES accounts(id);
  `)


// Create a savings goals table
await db.exec(`
  CREATE TABLE IF NOT EXISTS goals (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    target_amount NUMERIC NOT NULL DEFAULT 0,
    current_amount NUMERIC NOT NULL DEFAULT 0,
    target_date DATE,
    category TEXT NOT NULL,
    color TEXT
  );
`)
}

module.exports = { db, createTables }
