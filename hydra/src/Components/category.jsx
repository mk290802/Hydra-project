import { useState } from 'react'
import Navbar from './navbar'
import {
  ShoppingBasket,
  Utensils,
  House,
  Bus,
  GraduationCap,
  ShoppingBag,
  HeartPulse,
  Gamepad2,
  Receipt,
  Plane,
  MoreHorizontal
} from 'lucide-react'

const AddCategory = ({ categories, addCategory, pageNav }) => {
  const [selectedCategory, setSelectedCategory] = useState('')

  const expenseCategories = [
    { name: 'Groceries', icon: ShoppingBasket },
    { name: 'Eating Out', icon: Utensils },
    { name: 'Rent', icon: House },
    { name: 'Transport', icon: Bus },
    { name: 'Education', icon: GraduationCap },
    { name: 'Shopping', icon: ShoppingBag },
    { name: 'Health', icon: HeartPulse },
    { name: 'Entertainment', icon: Gamepad2 },
    { name: 'Bills', icon: Receipt },
    { name: 'Travel', icon: Plane },
    { name: 'Miscellaneous', icon: MoreHorizontal }
  ]

  const handleSubmit = (event) => {
    event.preventDefault()

    if (selectedCategory === '') {
      return
    }

    addCategory(selectedCategory)
    setSelectedCategory('')
  }

  return (
    <div>
      <Navbar pageNav={pageNav} />

      <h1>Expense Categories</h1>

      <p>Select a category for your expenses</p>

      <div>
        {expenseCategories.map(category => {
          const Icon = category.icon

          return (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
            >
              <Icon size={30} />
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>

      <button
        onClick={handleSubmit}
        disabled={selectedCategory === ''}
      >
        Add Category
      </button>

      <h2>Your Categories</h2>

      {categories.map(category => {
        const categoryOption = expenseCategories.find(
          option => option.name === category.name
        )

        if (!categoryOption) {
          return null
        }

        const Icon = categoryOption.icon

        return (
          <div key={category.id}>
            <Icon size={24} />
            <span>{category.name}</span>
          </div>
        )
      })}
    </div>
  )
}

export default AddCategory