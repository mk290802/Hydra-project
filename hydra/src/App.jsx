import { useState } from 'react'
import Home from './Components/home'
import AddCategory from './Components/category'
import Login from './Components/login'
import Bargraph from './Components/Bargraph.jsx'

const App = () => {
  const [nav, pageNav] = useState('category')

  const [categories, setCategories] = useState([])

  const [transactions, setTransactions] = useState([])

  const addCategory = (name, icon) => {
    const newCategory = {
      id: Date.now(),
      name: name,
      symbol: icon
    }

    setCategories(categories.concat(newCategory))
    pageNav('home')
  }

  const addIncome = (amount, source) => {
    const newTransaction = {
      id: Date.now(),
      type: 'income',
      amount: Number(amount),
      source: source
    }

    setTransactions(transactions.concat(newTransaction))
  }

  const addSpending = (amount, category) => {
    const newTransaction = {
      id: Date.now(),
      type: 'spending',
      amount: Number(amount),
      category: category
    }

    setTransactions(transactions.concat(newTransaction))
  }

  return (
    <div>

      {nav === 'home' && (
        <Home
          categories={categories}
          transactions={transactions}
          pageNav={pageNav}
        />
      )}

      {nav === 'category' && (
        <Bargraph />
      )}

    </div>
  )
}

export default App