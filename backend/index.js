const express = require('express')

const app = express()
const PORT = 3001

app.use(express.json())

app.get('/', (request, response) => {
  response.send('Welcome to the Hydra backend!')
})

app.listen(PORT, () => {
  console.log(`Hydra backend is running on port ${PORT}`)
})