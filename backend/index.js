
const express = require('express')

// Connect to the PGlite database
const { db, createTables } = require('./database')

const app = express()
const PORT = 3001

app.use(express.json())


// Welcome route
app.get('/', (request, response) => {
  response.send('Welcome to the Hydra backend!')
})

app.get('/api/categories', async (request, response) => {
  try {
    const result = await db.query(`
      SELECT
        c.id,
        c.name,
        c.budget,
        COALESCE(
          SUM(
            CASE
              WHEN t.type = 'expense' THEN t.amount
              ELSE 0
            END
          ),
          0
        ) AS spent
      FROM categories c
      LEFT JOIN transactions t
        ON c.id = t.category_id
      GROUP BY c.id, c.name, c.budget
      ORDER BY c.id
    `)

    response.json(result.rows)
  } catch (error) {
    console.error(error)
    response.status(500).json({
      error: 'Unable to get the categories'
    })
  }
})


// Add a new category
app.post('/api/categories', async (request, response) => {
  const body = request.body

  if (
    typeof body.name !== 'string' ||
    body.name.trim() === '' ||
    body.budget === undefined ||
    body.budget === '' ||
    !Number.isFinite(Number(body.budget)) ||
    Number(body.budget) < 0
  ) {
    return response.status(400).json({
      error: 'Please provide a category name and a valid budget'
    })
  }

  try {
    const result = await db.query(
      `INSERT INTO categories (name, budget, spent)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [body.name.trim(), Number(body.budget), 0]
    )

    response.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)
    response.status(500).json({
      error: 'Unable to create the category'
    })
  }
})


 // PUT: Update an existing category
 app.put('/api/categories/:id', async (request, response) => {
  const id = Number(request.params.id)
  const body = request.body

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({
      error: 'Invalid category ID'
    })
  }

  // Check the category name
  if (
    body.name !== undefined &&
    (typeof body.name !== 'string' || body.name.trim() === '')
  ) {
    return response.status(400).json({
      error: 'Category name cannot be empty'
    })
  }

  // Check the budget
  if (
    body.budget !== undefined &&
    (
      body.budget === '' ||
      !Number.isFinite(Number(body.budget)) ||
      Number(body.budget) < 0
    )
  ) {
    return response.status(400).json({
      error: 'Budget must be a valid non-negative number'
    })
  }

  // Check the amount spent
  if (
    body.spent !== undefined &&
    (
      body.spent === '' ||
      !Number.isFinite(Number(body.spent)) ||
      Number(body.spent) < 0
    )
  ) {
    return response.status(400).json({
      error: 'Spent must be a valid non-negative number'
    })
  }

  // Make sure there is something to update
  if (
    body.name === undefined &&
    body.budget === undefined &&
    body.spent === undefined
  ) {
    return response.status(400).json({
      error: 'Please provide a name, budget or spent amount to update'
    })
  }

  try {
    const result = await db.query(
      `UPDATE categories
       SET name = COALESCE($1, name),
           budget = COALESCE($2, budget),
           spent = COALESCE($3, spent)
       WHERE id = $4
       RETURNING *`,
      [
        body.name !== undefined ? body.name.trim() : null,
        body.budget !== undefined ? Number(body.budget) : null,
        body.spent !== undefined ? Number(body.spent) : null,
        id
      ]
    )

    if (result.rows.length === 0) {
      return response.status(404).json({
        error: 'Category not found'
      })
    }

    response.json(result.rows[0])
  } catch (error) {
    console.error(error)
    response.status(500).json({
      error: 'Unable to update the category'
    })
  }
})

// Delete a category
app.delete('/api/categories/:id', async (request, response) => {
  const id = Number(request.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({
      error: 'Invalid category ID'
    })
  }

  try {
    const result = await db.query(
      'DELETE FROM categories WHERE id = $1 RETURNING id',
      [id]
    )

    if (result.rows.length === 0) {
      return response.status(404).json({
        error: 'Category does not exist'
      })
    }

    response.status(204).end()
  } catch (error) {
    console.error(error)
    response.status(500).json({
      error: 'Unable to delete the category'
    })
  }
})




// Viewing  all accounts
app.get('/api/accounts', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT * FROM accounts
      ORDER BY id
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch accounts' })
  }
})

// Creating  a new account
app.post('/api/accounts', async (req, res) => {
  try {
    const { name, type, opening_balance = 0 } = req.body

    if (!name || !name.trim() || !type || !type.trim()) {
      return res.status(400).json({
        error: 'Account name and type are required'
      })
    }

    const balance = Number(opening_balance)

    if (!Number.isFinite(balance)) {
      return res.status(400).json({
        error: 'Opening balance must be a valid number'
      })
    }

    const result = await db.query(`
      INSERT INTO accounts (name, type, opening_balance)
      VALUES ($1, $2, $3)
      RETURNING *
    `, [name.trim(), type.trim(), balance])

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to create account' })
  }
})

// Updating an account
app.put('/api/accounts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { name, type, opening_balance } = req.body

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid account ID' })
    }

    if (
      (name !== undefined && (typeof name !== 'string' || !name.trim())) ||
      (type !== undefined && (typeof type !== 'string' || !type.trim()))
    ) {
      return res.status(400).json({
        error: 'Account name and type cannot be empty'
      })
    }

    if (
      opening_balance !== undefined &&
      (opening_balance === '' || !Number.isFinite(Number(opening_balance)))
    ) {
      return res.status(400).json({
        error: 'Opening balance must be a valid number'
      })
    }

    const result = await db.query(`
      UPDATE accounts
      SET
        name = COALESCE($1, name),
        type = COALESCE($2, type),
        opening_balance = COALESCE($3, opening_balance)
      WHERE id = $4
      RETURNING *
    `, [
      name === undefined ? null : name.trim(),
      type === undefined ? null : type.trim(),
      opening_balance === undefined ? null : Number(opening_balance),
      id
    ])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Account not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to update account' })
  }
})

// Deleting an account
app.delete('/api/accounts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid account ID' })
    }

    const result = await db.query(`
      DELETE FROM accounts
      WHERE id = $1
      RETURNING id
    `, [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Account not found' })
    }

    res.json({ message: 'Account deleted successfully' })
  } catch (error) {
    console.error(error)

    res.status(409).json({
      error: 'Account could not be deleted. It may have transactions linked to it.'
    })
  }
})


//Below here I have now placed the transaction routes

// getting all the transactions 
app.get('/api/transactions', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM transactions ORDER BY date DESC'
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: 'Failed to get transactions' })
  }
})

// getting only one transaction 
app.get('/api/transactions/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ error: 'Invalid transaction ID' })
    }

    const result = await db.query(
      'SELECT * FROM transactions WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ error: 'Failed to get transaction' })
  }
})


 // Creating a transaction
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

    // Checking the  transaction type
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({
        error: 'Type must be income or expense'
      })
    }

    // Checking the amount
    if (
      amount === undefined ||
      amount === null ||
      amount === '' ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({
        error: 'Please enter a valid amount'
      })
    }

    // Checking the description
    if (typeof description !== 'string') {
      return res.status(400).json({
        error: 'Description must be text'
      })
    }

    // Checking the date if provided
    if (
      date &&
      (
        typeof date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date
      )
    ) {
      return res.status(400).json({
        error: 'Please use a valid date in YYYY-MM-DD format'
      })
    }

    // Checking the  category ID if provided
    if (
      category_id !== undefined &&
      category_id !== null &&
      category_id !== '' &&
      (!Number.isInteger(Number(category_id)) ||
       Number(category_id) < 1)
    ) {
      return res.status(400).json({
        error: 'Invalid category ID'
      })
    }

    // Checking the  account ID if provided
    if (
      account_id !== undefined &&
      account_id !== null &&
      account_id !== '' &&
      (!Number.isInteger(Number(account_id)) ||
       Number(account_id) < 1)
    ) {
      return res.status(400).json({
        error: 'Invalid account ID'
      })
    }

    // Saving the transaction
    const result = await db.query(
     `INSERT INTO transactions
  (type, amount, date, category_id, account_id)
 VALUES
  ($1, $2, COALESCE($3::date, CURRENT_DATE), $4, $5)
 RETURNING *`,
 [
  type,
  Number(amount),
  date || null,
  category_id ? Number(category_id) : null,
  account_id ? Number(account_id) : null
]
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)

    if (error.code === '23503') {
      return res.status(400).json({
        error: 'The selected category or account does not exist'
      })
    }

    res.status(500).json({
      error: 'Failed to create transaction'
    })
  }
})


// updating a transaction
app.put('/api/transactions/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { type, amount, date, category_id } = req.body

    if (!Number.isInteger(id) || id < 1) {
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
      return res.status(400).json({
        error: 'Amount must be a number greater than zero in rands'
      })
    }

    if (
      date &&
      (isNaN(Date.parse(date)) ||
       !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
       new Date(date).toISOString().slice(0, 10) !== date)
    ) {
      return res.status(400).json({ error: 'Invalid date. Use YYYY-MM-DD' })
    }

    if (
      category_id !== undefined &&
      category_id !== null &&
      (!Number.isInteger(Number(category_id)) || Number(category_id) < 1)
    ) {
      return res.status(400).json({ error: 'Invalid category ID' })
    }

    const result = await db.query(
      `UPDATE transactions
       SET type = $1, amount = $2,
           date = COALESCE($3::date, date),
           category_id = $4
       WHERE id = $5
       RETURNING *`,
      [
        type,
        Number(amount),
        date || null,
        category_id == null ? null : Number(category_id),
        id
      ]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    if (error.code === '23503') {
      return res.status(400).json({ error: 'Category does not exist' })
    }

    res.status(500).json({ error: 'Failed to update transaction' })
  }
})

// deleting a transaction
app.delete('/api/transactions/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ error: 'Invalid transaction ID' })
    }

    const result = await db.query(
      'DELETE FROM transactions WHERE id = $1 RETURNING id'
    , [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' })
    }

    res.json({ message: 'Transaction deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete transaction' })
  }
})


//linking our categories to transactions 


app.get('/api/categories/:id/transactions', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: 'Invalid category ID'
      })
    }

    const result = await db.query(
      'SELECT * FROM transactions WHERE category_id = $1',
      [id]
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get category transactions'
    })
  }
})


 // Bar graph backend api
 
app.get('/api/reports/category-spending', async (request, response) => {
  try {
    const result = await db.query(`
      SELECT
        c.name AS category,
        COALESCE(SUM(t.amount), 0) AS amount
      FROM categories c
      LEFT JOIN transactions t
        ON c.id = t.category_id
        AND t.type = 'expense'
        AND t.date >= DATE_TRUNC('month', CURRENT_DATE)::date
        AND t.date < (
          DATE_TRUNC('month', CURRENT_DATE)
          + INTERVAL '1 month'
        )::date
      GROUP BY c.id, c.name
      ORDER BY c.name;
    `)

    response.json(result.rows)
  } catch (error) {
    console.error('Error loading category spending:', error)

    response.status(500).json({
      error: 'Unable to load category spending'
    })
  }
})




// Start the server after creating the database tables
async function startServer() {
  try {
    await createTables()

    app.listen(PORT, () => {
      console.log(`Hydra backend is running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Unable to start the Hydra backend:', error)
    process.exitCode = 1
  }
}

startServer()
