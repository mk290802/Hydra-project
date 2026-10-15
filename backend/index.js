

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

// here i want to be able to add categories 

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

//now i want to try and be able to update the categories 
app.put('/api/categories/:id', (request,respond)=> {
  const id = Number(request.params.id)
  const body = request.body


if(!category) {
  return response.status(404).json({error:'Category not found'})
}

const updatedCategory ={
  ...category ,
  name :body.name ?? category.name,
  budget : body.budget !== undefined
    ? Number(body.budget)
    : category.budget
}

categories = categories.map(category => 
  category.id === id? updatedCategory : category
)

response.json(updatedCategory)
})

//I want to able to be able to delete categories now 
app.delete('/api/categories/:id',(request,response) => {
  const id = Number(request.params.id)

  const category = categories.find(category => category.id === id)

  if(!category) {
    return response.status(404).json({error:'Category does not exist'})
  }

  categories = categories.filter(category => category.id !== id)

  response.status(204).end()
})


app.listen(PORT, () => {
  console.log(`Hydra backend is running on port ${PORT}`)
})
