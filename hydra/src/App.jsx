import { useState } from 'react'
import Home from './Components/home'
import AddCategory from './Components/category'

const App = () => {
  const [nav, pageNav] = useState('home')
  const [categories, setCategories] = useState([])
  const [selectACategory, setSelectACategory] = useState(null)

  const addCategory = (name, budget, icon) => {
    const newCategory = {
      id: Date.now(),
      name: name,
      budget: Number(budget),
      spent: 0,
      symbol: icon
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

  const selectCategory = (category) => {
    setSelectACategory(category)
  }

  const backToCategories = () => {
    setSelectACategory(null)
  }

  return (
    <div>

      {nav === 'home' && (
        <Home
          categories={categories}
          updateSpent={updateSpent}
          pageNav={pageNav}
          selectCategory={selectCategory}
          selectedCategory={selectACategory}
          backToCategories={backToCategories}
        />
      )}

      {nav === 'addCategory' && (
        <AddCategory
          addCategory={addCategory}
          pageNav={pageNav}
        />
      )}

    </div>
  )
}

export default App