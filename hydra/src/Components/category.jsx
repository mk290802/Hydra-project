import { useState } from 'react'
import Navbar from './navbar'

const AddCategory = ({ categories, addCategory, pageNav }) => {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (name.trim() === '') {
      return
    }

    addCategory(name.trim(), icon || '📁')

    setName('')
    setIcon('')
  }

  return (
    <div>
      <Navbar pageNav={pageNav} />

      <h1>Manage Categories</h1>

      <h2>Add a Category</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Category Name</label>

          <input
            type="text"
            placeholder="e.g. Groceries"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div>
          <label>Choose an Icon (emoji)</label>

          <input
            type="text"
            placeholder="e.g. 🛒"
            value={icon}
            onChange={(event) => setIcon(event.target.value)}
          />
        </div>

        <button type="submit">
          Add Category
        </button>
      </form>

      <h2>Your Categories</h2>

      {categories.length === 0 ? (
        <p>No categories have been added yet.</p>
      ) : (
        <ul>
          {categories.map(category => (
            <li key={category.id}>
              {category.symbol} {category.name}
            </li>
          ))}
        </ul>
      )}

      <button onClick={() => pageNav('transactions')}>
        Go to Transactions
      </button>
    </div>
  )
}

export default AddCategory