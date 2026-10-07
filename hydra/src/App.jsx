import { useState } from 'react'
import Home from './Home'
import AddCategory from './AddCategory'

const App = () => {
  const [nav, pageNav] = useState('home')

  const [categories, setCategories] = useState([])

  const addCategory = (name, budget) => {
    const newCategory = {
      id: Date.now(),
      name: name,
      budget: Number(budget),
      spent: 0
    }

    setCategories(categories.concat(newCategory))
    pageNav('home')
  }

  const updateSpent = (id, amount) => {
    const updatedCategories = categories.map(category => {
      if (category.id === id) {
        return {
          ...category,
          spent: Number(amount)
        }
      }

      return category
    })

    setCategories(updatedCategories)
  }

  return (
    <div>
      {page === 'home' && (
        <Home
          categories={categories}
          updateSpent={updateSpent}
          pageNav={pageNav}
        />
      )}

      {page === 'addCategory' && (
        <AddCategory
          addCategory={addCategory}
          pageNav={pageNav}
        />
      )}
    </div>
  )
}

export default App