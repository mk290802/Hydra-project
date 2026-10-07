import { useState } from 'react'
import Navbar from './Navbar'

const AddCategory = ({ addCategory, pageNav }) => {
  const [name, setName] = useState('')
  const [budget, setBudget] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (name === '' || budget === '') return

    addCategory(name, budget)

    setName('')
    setBudget('')
  }


  return (
    <div>
      <Navbar pageNav={pageNav} />

      <h1>Please enter a Category</h1>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Category Name</label>

          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            
          />
        </div>

        <div>
          <label>Enter your Budget for this category</label>

          <input
            type="number"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            
          />
        </div>

        <button type="submit">
          Add Category
        </button>

      </form>
    </div>
  )
}

export default AddCategory