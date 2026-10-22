


const express = require('express')
const { db, createTables } = require('./database')

const app = express()
const PORT = 3001

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

app.use(express.json())

// Creating the budgets table 
async function createBudgetTable() {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS budgets (
      id SERIAL PRIMARY KEY,
      category_id INTEGER NOT NULL REFERENCES categories(id),
      month DATE NOT NULL,
      planned_amount NUMERIC NOT NULL CHECK (planned_amount >= 0),
      UNIQUE (category_id, month)
    );
  `)
}

//  checking  whether an ID is a valid positive integer
function validId(id) {
  return Number.isInteger(Number(id)) && Number(id) > 0
}

// checking  dates written as YYYY-MM-DD
function validDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false

  const parsed = new Date(date)

  return (
    Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  )
}

function validAccountType(type) {
  return ['Bank', 'Cash', 'Savings'].includes(type)
}

// Welcome route
app.get('/', (req, res) => {
  res.send('Welcome to the Hydra backend!')
})



// Get all categories and calculate spending from transactions
app.get('/api/categories', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        c.id,
        c.name,
        c.budget,
        c.symbol,
        COALESCE(
          SUM(
            CASE
              WHEN t.type = 'expense' THEN t.amount
              ELSE 0
            END
          ), 0
        ) AS spent
      FROM categories c
      LEFT JOIN transactions t ON t.category_id = c.id
      GROUP BY c.id, c.name, c.budget, c.symbol
      ORDER BY c.id
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get categories' })
  }
})

// Get one category
app.get('/api/categories/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    const result = await db.query(
      'SELECT * FROM categories WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get category' })
  }
})

// Create a category
app.post('/api/categories', async (req, res) => {
  try {
    const { name, budget = 0, symbol } = req.body

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Category name is required' })
    }

    if (
      budget === '' ||
      !Number.isFinite(Number(budget)) ||
      Number(budget) < 0
    ) {
      return res.status(400).json({ error: 'Invalid category budget' })
    }

    if (symbol !== undefined && typeof symbol !== 'string') {
      return res.status(400).json({ error: 'Invalid category symbol' })
    }

    const result = await db.query(`
      INSERT INTO categories (name, budget, spent, symbol)
      VALUES ($1, $2, 0, $3)
      RETURNING *
    `, [name.trim(), Number(budget), symbol ?? '🏷️'])

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to create category' })
  }
})

// Update a category

app.put('/api/categories/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { name, budget, symbol, color } = req.body

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    if (
      name !== undefined &&
      (typeof name !== 'string' || !name.trim())
    ) {
      return res.status(400).json({
        error: 'Category name cannot be empty'
      })
    }

    if (
      budget !== undefined &&
      (budget === '' ||
        !Number.isFinite(Number(budget)) ||
        Number(budget) < 0)
    ) {
      return res.status(400).json({
        error: 'Invalid category budget'
      })
    }

    if (symbol !== undefined && typeof symbol !== 'string') {
      return res.status(400).json({ error: 'Invalid category symbol' })
    }

    if (color !== undefined && typeof color !== 'string') {
      return res.status(400).json({ error: 'Invalid category color' })
    }

    if (
      name === undefined &&
      budget === undefined &&
      symbol === undefined &&
      color === undefined
    ) {
      return res.status(400).json({
        error: 'Provide category details to update'
      })
    }

    const result = await db.query(`
      UPDATE categories
      SET name = COALESCE($1, name),
          budget = COALESCE($2, budget),
          symbol = COALESCE($3, symbol),
          color = COALESCE($4, color)
      WHERE id = $5
      RETURNING *
    `, [
      name === undefined ? null : name.trim(),
      budget === undefined ? null : Number(budget),
      symbol === undefined ? null : symbol,
      color === undefined ? null : color,
      id
    ])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to update category' })
  }
})

// Delete a category while keeping its transaction history.
app.delete('/api/categories/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    await db.exec('BEGIN')

    await db.query(
      'UPDATE transactions SET category_id = NULL WHERE category_id = $1',
      [id]
    )
    await db.query('DELETE FROM budgets WHERE category_id = $1', [id])

    const result = await db.query(
      'DELETE FROM categories WHERE id = $1 RETURNING id',
      [id]
    )

    await db.exec('COMMIT')

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' })
    }

    res.status(204).end()
  } catch (error) {
    try {
      await db.exec('ROLLBACK')
    } catch (rollbackError) {
      console.error('Unable to roll back category deletion:', rollbackError)
    }

    console.error(error)
    res.status(500).json({ error: 'Unable to delete category' })
  }
})

// Get transactions belonging to a  specific category
app.get('/api/categories/:id/transactions', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    const result = await db.query(`
      SELECT *
      FROM transactions
      WHERE category_id = $1
      ORDER BY date DESC, id DESC
    `, [id])

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get category transactions' })
  }
})

// Get all current balances
app.get('/api/accounts', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        a.id,
        a.type,
        a.opening_balance,
        a.opening_balance
          + COALESCE(
              SUM(
                CASE
                  WHEN t.type = 'income' THEN t.amount
                  WHEN t.type = 'expense' THEN -t.amount
                  ELSE 0
                END
              ), 0
            ) AS balance
      FROM accounts a
      LEFT JOIN transactions t ON t.account_id = a.id
      GROUP BY a.id, a.type, a.opening_balance
      ORDER BY a.id
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get accounts' })
  }
})

// Get one account
app.get('/api/accounts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid account ID' })
    }

    const result = await db.query(`
      SELECT
        a.id,
        a.type,
        a.opening_balance,
        a.opening_balance
          + COALESCE(
              SUM(
                CASE
                  WHEN t.type = 'income' THEN t.amount
                  WHEN t.type = 'expense' THEN -t.amount
                  ELSE 0
                END
              ), 0
            ) AS balance
      FROM accounts a
      LEFT JOIN transactions t ON t.account_id = a.id
      WHERE a.id = $1
      GROUP BY a.id, a.type, a.opening_balance
    `, [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Account not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get account' })
  }
})

// Create an account
app.post('/api/accounts', async (req, res) => {
  try {
    const { type, opening_balance = 0 } = req.body

    if (!validAccountType(type)) {
      return res.status(400).json({
        error: 'Account type must be Bank, Cash, or Savings'
      })
    }

    if (
      opening_balance === '' ||
      !Number.isFinite(Number(opening_balance)) ||
      Number(opening_balance) < 0
    ) {
      return res.status(400).json({
        error: 'Opening balance must be a non-negative number'
      })
    }

    const result = await db.query(`
      INSERT INTO accounts (type, opening_balance)
      VALUES ($1, $2)
      RETURNING id, type, opening_balance
    `, [type, Number(opening_balance)])

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to create account' })
  }
})

// Update an account
app.put('/api/accounts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { type, opening_balance } = req.body

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid account ID' })
    }

    if (type !== undefined && !validAccountType(type)) {
      return res.status(400).json({
        error: 'Account type must be Bank, Cash, or Savings'
      })
    }

    if (
      opening_balance !== undefined &&
      (opening_balance === '' ||
        !Number.isFinite(Number(opening_balance)) ||
        Number(opening_balance) < 0)
    ) {
      return res.status(400).json({
        error: 'Opening balance must be a non-negative number'
      })
    }

    if (type === undefined && opening_balance === undefined) {
      return res.status(400).json({
        error: 'Provide an account type or opening balance'
      })
    }

    await db.query(`
      UPDATE accounts
      SET type = COALESCE($1, type),
          opening_balance = COALESCE($2, opening_balance)
      WHERE id = $3
    `, [
      type === undefined ? null : type,
      opening_balance === undefined ? null : Number(opening_balance),
      id
    ])

    const result = await db.query(`
      SELECT
        a.id,
        a.type,
        a.opening_balance,
        a.opening_balance
          + COALESCE(
              SUM(
                CASE
                  WHEN t.type = 'income' THEN t.amount
                  WHEN t.type = 'expense' THEN -t.amount
                  ELSE 0
                END
              ), 0
            ) AS balance
      FROM accounts a
      LEFT JOIN transactions t ON t.account_id = a.id
      WHERE a.id = $1
      GROUP BY a.id, a.type, a.opening_balance
    `, [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Account not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to update account' })
  }
})

// Delete an account
app.delete('/api/accounts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid account ID' })
    }

    const result = await db.query(
      'DELETE FROM accounts WHERE id = $1 RETURNING id',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Account not found' })
    }

    res.status(204).end()
  } catch (error) {
    console.error(error)

    if (error.code === '23503') {
      return res.status(409).json({
        error: 'Account has linked transactions and cannot be deleted'
      })
    }

    res.status(500).json({ error: 'Unable to delete account' })
  }
})




// Get all transactions
app.get('/api/transactions', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        t.id,
        t.type,
        t.amount,
        t.date,
        t.category_id,
        c.name AS category_name,
        t.account_id,
        a.type AS account_type,
        t.description
      FROM transactions t
      LEFT JOIN categories c ON c.id = t.category_id
      LEFT JOIN accounts a ON a.id = t.account_id
      ORDER BY t.date DESC, t.id DESC
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get transactions' })
  }
})

// Getting  one transaction
app.get('/api/transactions/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid transaction ID' })
    }

    const result = await db.query(`
      SELECT
        t.id,
        t.type,
        t.amount,
        t.date,
        t.category_id,
        c.name AS category_name,
        t.account_id,
        a.type AS account_type,
        t.description
      FROM transactions t
      LEFT JOIN categories c ON c.id = t.category_id
      LEFT JOIN accounts a ON a.id = t.account_id
      WHERE t.id = $1
    `, [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get transaction' })
  }
})

// Creating  a transaction
app.post('/api/transactions', async (req, res) => {
  try {
    const {
      type,
      amount,
      date,
      category_id,
      account_id,
      description = ''
    } = req.body

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({
        error: 'Type must be income or expense'
      })
    }

    if (
      amount === undefined ||
      amount === null ||
      amount === '' ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({ error: 'Invalid transaction amount' })
    }

    if (date && !validDate(date)) {
      return res.status(400).json({
        error: 'Date must use YYYY-MM-DD format'
      })
    }

    if (
      category_id !== undefined &&
      category_id !== null &&
      category_id !== '' &&
      !validId(category_id)
    ) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    if (
      account_id !== undefined &&
      account_id !== null &&
      account_id !== '' &&
      !validId(account_id)
    ) {
      return res.status(400).json({ error: 'Invalid account ID' })
    }

    if (typeof description !== 'string') {
      return res.status(400).json({ error: 'Description must be text' })
    }

    const result = await db.query(`
      INSERT INTO transactions
        (type, amount, date, category_id, account_id, description)
      VALUES
        ($1, $2, COALESCE($3::date, CURRENT_DATE), $4, $5, $6)
      RETURNING *
    `, [
      type,
      Number(amount),
      date || null,
      category_id ? Number(category_id) : null,
      account_id ? Number(account_id) : null,
      description.trim()
    ])

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)

    if (error.code === '23503') {
      return res.status(400).json({
        error: 'The selected category or account does not exist'
      })
    }

    res.status(500).json({ error: 'Unable to create transaction' })
  }
})

// Update a transaction
app.put('/api/transactions/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const {
      type,
      amount,
      date,
      category_id,
      account_id,
      description
    } = req.body

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid transaction ID' })
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({
        error: 'Type must be income or expense'
      })
    }

    if (
      amount === undefined ||
      amount === null ||
      amount === '' ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({ error: 'Invalid transaction amount' })
    }

    if (
      date !== undefined &&
      date !== null &&
      date !== '' &&
      !validDate(date)
    ) {
      return res.status(400).json({
        error: 'Date must use YYYY-MM-DD format'
      })
    }

    if (
      category_id !== undefined &&
      category_id !== null &&
      category_id !== '' &&
      !validId(category_id)
    ) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    if (
      account_id !== undefined &&
      account_id !== null &&
      account_id !== '' &&
      !validId(account_id)
    ) {
      return res.status(400).json({ error: 'Invalid account ID' })
    }

    if (description !== undefined && typeof description !== 'string') {
      return res.status(400).json({ error: 'Description must be text' })
    }

    const existing = await db.query(
      'SELECT * FROM transactions WHERE id = $1',
      [id]
    )

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' })
    }

    const current = existing.rows[0]

    const result = await db.query(`
      UPDATE transactions
      SET type = $1,
          amount = $2,
          date = $3::date,
          category_id = $4,
          account_id = $5,
          description = $6
      WHERE id = $7
      RETURNING *
    `, [
      type,
      Number(amount),
      date || current.date,
      category_id === undefined
        ? current.category_id
        : category_id === '' ? null : category_id,
      account_id === undefined
        ? current.account_id
        : account_id === '' ? null : account_id,
      description === undefined ? current.description : description.trim(),
      id
    ])

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)

    if (error.code === '23503') {
      return res.status(400).json({
        error: 'The selected category or account does not exist'
      })
    }

    res.status(500).json({ error: 'Unable to update transaction' })
  }
})

// Deleting   a transaction
app.delete('/api/transactions/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid transaction ID' })
    }

    const result = await db.query(
      'DELETE FROM transactions WHERE id = $1 RETURNING id',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' })
    }

    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to delete transaction' })
  }
})


// Get all budgets and categories 
app.get('/api/budgets', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        b.id,
        b.category_id,
        c.name AS category_name,
        b.month,
        b.planned_amount
      FROM budgets b
      JOIN categories c ON c.id = b.category_id
      ORDER BY b.month DESC, c.name
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get budgets' })
  }
})

// Getting  one budget
app.get('/api/budgets/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid budget ID' })
    }

    const result = await db.query(
      'SELECT * FROM budgets WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Budget not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get budget' })
  }
})

// Create a monthly budget
app.post('/api/budgets', async (req, res) => {
  try {
    const { category_id, month, planned_amount } = req.body

    if (!validId(category_id)) {
      return res.status(400).json({ error: 'Valid category ID is required' })
    }

    if (!month || !validDate(month) || !month.endsWith('-01')) {
      return res.status(400).json({
        error: 'Month must be the first day of a month, e.g. 2026-10-01'
      })
    }

    if (
      planned_amount === undefined ||
      planned_amount === '' ||
      !Number.isFinite(Number(planned_amount)) ||
      Number(planned_amount) < 0
    ) {
      return res.status(400).json({ error: 'Invalid planned amount' })
    }

    const result = await db.query(`
      INSERT INTO budgets (category_id, month, planned_amount)
      VALUES ($1, $2, $3)
      RETURNING *
    `, [Number(category_id), month, Number(planned_amount)])

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)

    if (error.code === '23505') {
      return res.status(409).json({
        error: 'A budget already exists for this category and month'
      })
    }

    if (error.code === '23503') {
      return res.status(400).json({ error: 'Category does not exist' })
    }

    res.status(500).json({ error: 'Unable to create budget' })
  }
})

// Update a budget
app.put('/api/budgets/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { category_id, month, planned_amount } = req.body

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid budget ID' })
    }

    if (category_id !== undefined && !validId(category_id)) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    if (
      month !== undefined &&
      (!validDate(month) || !month.endsWith('-01'))
    ) {
      return res.status(400).json({
        error: 'Month must be the first day of a month'
      })
    }

    if (
      planned_amount !== undefined &&
      (planned_amount === '' ||
       !Number.isFinite(Number(planned_amount)) ||
       Number(planned_amount) < 0)
    ) {
      return res.status(400).json({ error: 'Invalid planned amount' })
    }

    if (
      category_id === undefined &&
      month === undefined &&
      planned_amount === undefined
    ) {
      return res.status(400).json({ error: 'Provide budget details to update' })
    }

    const result = await db.query(`
      UPDATE budgets
      SET category_id = COALESCE($1, category_id),
          month = COALESCE($2::date, month),
          planned_amount = COALESCE($3, planned_amount)
      WHERE id = $4
      RETURNING *
    `, [
      category_id === undefined ? null : Number(category_id),
      month === undefined ? null : month,
      planned_amount === undefined ? null : Number(planned_amount),
      id
    ])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Budget not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)

    if (error.code === '23505') {
      return res.status(409).json({
        error: 'A budget already exists for this category and month'
      })
    }

    if (error.code === '23503') {
      return res.status(400).json({ error: 'Category does not exist' })
    }

    res.status(500).json({ error: 'Unable to update budget' })
  }
})

// Delete a budget
app.delete('/api/budgets/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!validId(id)) {
      return res.status(400).json({ error: 'Invalid budget ID' })
    }

    const result = await db.query(
      'DELETE FROM budgets WHERE id = $1 RETURNING id',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Budget not found' })
    }

    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to delete budget' })
  }
})



// displaying the overall balances api routes 
app.get('/api/summary', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        COALESCE(SUM(
          CASE
            WHEN type = 'income' THEN amount
            ELSE 0
          END
        ), 0) AS total_income,

        COALESCE(SUM(
          CASE
            WHEN type = 'expense' THEN amount
            ELSE 0
          END
        ), 0) AS total_expenses

      FROM transactions
    `)

    const income = Number(result.rows[0].total_income)
    const expenses = Number(result.rows[0].total_expenses)

    res.json({
      total_income: income,
      total_expenses: expenses,
      current_balance: income - expenses
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: 'Unable to get dashboard summary'
    })
  }
})

// Monthly budget vs actual money spent by the user api 
app.get('/api/summary/budgets', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        b.id AS budget_id,
        b.category_id,
        c.name AS category_name,
        b.month,
        b.planned_amount,
        COALESCE(SUM(
          CASE
            WHEN t.type = 'expense' THEN t.amount
            ELSE 0
          END
        ), 0) AS actual_spending,
        b.planned_amount - COALESCE(SUM(
          CASE
            WHEN t.type = 'expense' THEN t.amount
            ELSE 0
          END
        ), 0) AS remaining
      FROM budgets b
      JOIN categories c ON c.id = b.category_id
      LEFT JOIN transactions t
        ON t.category_id = b.category_id
        AND t.date >= b.month
        AND t.date < b.month + INTERVAL '1 month'
      GROUP BY
        b.id, b.category_id, c.name, b.month, b.planned_amount
      ORDER BY b.month DESC, c.name
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get budget summary' })
  }
})


 // Getting all savings goals
app.get('/api/goals', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        id,
        name,
        target_amount,
        current_amount,
        target_date,
        category,
        color
      FROM goals
      ORDER BY id DESC
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to get savings goals' })
  }
})

// Create a savings goal
app.post('/api/goals', async (req, res) => {
  try {
    const {
      id,
      name,
      target_amount,
      current_amount,
      target_date,
      category,
      color
    } = req.body

    if (typeof id !== 'string' || !id.trim()) {
      return res.status(400).json({ error: 'Valid goal ID is required' })
    }

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Goal name is required' })
    }

    if (
      target_amount === undefined ||
      target_amount === '' ||
      !Number.isFinite(Number(target_amount)) ||
      Number(target_amount) <= 0
    ) {
      return res.status(400).json({ error: 'Invalid target amount' })
    }

    if (
      current_amount !== undefined &&
      (current_amount === '' ||
       !Number.isFinite(Number(current_amount)) ||
       Number(current_amount) < 0)
    ) {
      return res.status(400).json({ error: 'Invalid current amount' })
    }

    if (typeof category !== 'string' || !category.trim()) {
      return res.status(400).json({ error: 'Goal category is required' })
    }

    if (target_date && !validDate(target_date)) {
      return res.status(400).json({ error: 'Invalid target date' })
    }

    const result = await db.query(`
      INSERT INTO goals (
        id, name, target_amount, current_amount,
        target_date, category, color
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [
      id.trim(),
      name.trim(),
      Number(target_amount),
      current_amount === undefined ? 0 : Number(current_amount),
      target_date || null,
      category.trim(),
      color || null
    ])

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)

    if (error.code === '23505') {
      return res.status(409).json({ error: 'This goal already exists' })
    }

    res.status(500).json({ error: 'Unable to create savings goal' })
  }
})


 // Update a savings goal
app.put('/api/goals/:id', async (req, res) => {
  try {
    const id = req.params.id
    const {
      name,
      target_amount,
      current_amount,
      target_date,
      category,
      color
    } = req.body

    if (!id || typeof id !== 'string' || !id.trim()) {
      return res.status(400).json({ error: 'Invalid goal ID' })
    }

    if (
      name !== undefined &&
      (typeof name !== 'string' || !name.trim())
    ) {
      return res.status(400).json({ error: 'Invalid goal name' })
    }

    if (
      target_amount !== undefined &&
      (target_amount === '' ||
       !Number.isFinite(Number(target_amount)) ||
       Number(target_amount) <= 0)
    ) {
      return res.status(400).json({ error: 'Invalid target amount' })
    }

    if (
      current_amount !== undefined &&
      (current_amount === '' ||
       !Number.isFinite(Number(current_amount)) ||
       Number(current_amount) < 0)
    ) {
      return res.status(400).json({ error: 'Invalid current amount' })
    }

    if (
      category !== undefined &&
      (typeof category !== 'string' || !category.trim())
    ) {
      return res.status(400).json({ error: 'Invalid goal category' })
    }

    if (target_date !== undefined && target_date !== null &&
        target_date !== '' && !validDate(target_date)) {
      return res.status(400).json({ error: 'Invalid target date' })
    }

    const result = await db.query(`
      UPDATE goals
      SET name = COALESCE($1, name),
          target_amount = COALESCE($2, target_amount),
          current_amount = COALESCE($3, current_amount),
          target_date = CASE
            WHEN $4::boolean THEN $5::date
            ELSE target_date
          END,
          category = COALESCE($6, category),
          color = CASE
            WHEN $7::boolean THEN $8
            ELSE color
          END
      WHERE id = $9
      RETURNING *
    `, [
      name === undefined ? null : name.trim(),
      target_amount === undefined ? null : Number(target_amount),
      current_amount === undefined ? null : Number(current_amount),
      target_date !== undefined,
      target_date || null,
      category === undefined ? null : category.trim(),
      color !== undefined,
      color ?? null,
      id
    ])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Savings goal not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to update savings goal' })
  }
})

// Delete a savings goal
app.delete('/api/goals/:id', async (req, res) => {
  try {
    const id = req.params.id

    if (!id || typeof id !== 'string' || !id.trim()) {
      return res.status(400).json({ error: 'Invalid goal ID' })
    }

    const result = await db.query(
      'DELETE FROM goals WHERE id = $1 RETURNING id',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Savings goal not found' })
    }

    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to delete savings goal' })
  }
})





// our bar graph api route 
app.get('/api/reports/category-spending', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        c.name AS category,
        COALESCE(SUM(t.amount), 0) AS amount
      FROM categories c
      LEFT JOIN transactions t
        ON t.category_id = c.id
        AND t.type = 'expense'
        AND t.date >= DATE_TRUNC('month', CURRENT_DATE)::date
        AND t.date < (
          DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
        )::date
      GROUP BY c.id, c.name
      ORDER BY c.name
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to load category spending' })
  }
})


// when user deletes account all their data must be deleted
app.delete('/api/profile/data', async (req, res) => {
  try {
    await db.exec('BEGIN')

    await db.exec(`
      DELETE FROM transactions;
      DELETE FROM budgets;
      DELETE FROM goals;
      DELETE FROM accounts;
      DELETE FROM categories;
    `)

    await db.exec('COMMIT')

    res.json({ message: 'Hydra profile data cleared successfully' })
  } catch (error) {
    try {
      await db.exec('ROLLBACK')
    } catch (rollbackError) {
      console.error('Rollback failed:', rollbackError)
    }

    console.error('Unable to clear Hydra profile data:', error)
    res.status(500).json({ error: 'Unable to clear profile data' })
  }
})

// starting the server 
async function startServer() {
  try {
    await createTables()
    await createBudgetTable()

    app.listen(PORT, () => {
      console.log(`Hydra backend is running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Something is wrong somewhere in your code please go check ', error)
    process.exitCode = 1
  }
}

startServer()
