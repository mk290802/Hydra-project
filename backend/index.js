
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

// GET: Get all categories from the database
app.get('/api/categories', async (request, response) => {
  try {
    const result = await db.query(
      'SELECT * FROM categories ORDER BY id'
    )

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
