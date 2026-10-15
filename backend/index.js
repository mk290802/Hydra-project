

const express = require('express')

const app = express()
const PORT = 3001

app.use(express.json())

let categories = []

app.get('/', (request, response) => {
  response.send('Welcome to the Hydra backend!')
})

app.get('/api/categories', (request, response) => {
  response.json(categories)
})

app.post('/api/categories', (request, response) => {
  const body = request.body

  const category = {
    id: Date.now(),
    name: body.name,
    budget: Number(body.budget),
    spent: 0
  }

  categories = categories.concat(category)

  response.status(201).json(category)
})

app.listen(PORT, () => {
  console.log(`Hydra backend is running on port ${PORT}`)
})
