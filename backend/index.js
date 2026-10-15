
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

app.listen(PORT, () => {
  console.log(`Hydra backend is running on port ${PORT}`)
})
