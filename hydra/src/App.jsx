
import { useState } from 'react'
import Home from './Components/home'
import Bargraph from './Components/Bargraph.jsx'
import BudgetTable from './Components/Table.jsx'

const App = () => {
  const [nav, pageNav] = useState('explore')
  const [categories, setCategories] = useState([])
  const [transactions, setTransactions] = useState([])

  // Add a new category
  const addCategory = (name, icon) => {
    const newCategory = {
      id: Date.now(),
      name: name,
      symbol: icon
    }

    setCategories(prev => prev.concat(newCategory))
    pageNav('home')
  }

  // Add income
  const addIncome = (amount, source) => {
    const newTransaction = {
      id: Date.now(),
      type: 'income',
      amount: Number(amount),
      source: source
    }

    setTransactions(prev => prev.concat(newTransaction))
  }

  // Add spending
  const addSpending = (amount, category) => {
    const newTransaction = {
      id: Date.now(),
      type: 'spending',
      amount: Number(amount),
      category: category
    }

    setTransactions(prev => prev.concat(newTransaction))
  }

  return (
    <div>
      {nav === 'home' && (
        <Home
          categories={categories}
          transactions={transactions}
          pageNav={pageNav}
          addCategory={addCategory}
          addIncome={addIncome}
          addSpending={addSpending}
        />
      )}

      {nav === 'category' && (
        <Bargraph />
      )}

      {nav === 'explore' && (
        <BudgetTable />
      )}
    </div>
  )
}

export default App
