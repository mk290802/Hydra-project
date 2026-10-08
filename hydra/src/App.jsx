import { useState } from 'react'
import Home from './Components/home'
import AddCategory from './Components/category'
import MyTransactions from './Components/transactions'

const App = () => {
  const [nav, pageNav] = useState('home')
  const [categories, setCategories] = useState([])
  const [transactions, setTransactions] = useState([])

  // Add a new category
  const addCategory = (name, icon) => {
    const newCategory = {
      id: Date.now(),
      name: name,
      symbol: icon
    }

    setCategories(previousCategories =>
      previousCategories.concat(newCategory)
    )

    pageNav('home')
  }

  // Add money received
  const addIncome = (amount, source) => {
    const newTransaction = {
      id: Date.now(),
      type: 'income',
      amount: Number(amount),
      source: source
    }

    setTransactions(previousTransactions =>
      previousTransactions.concat(newTransaction)
    )
  }

  // Add money spent
  const addMoneySpent = (amount, category) => {
    const newTransaction = {
      id: Date.now(),
      type: 'spending',
      amount: Number(amount),
      category: category
    }

    setTransactions(previousTransactions =>
      previousTransactions.concat(newTransaction)
    )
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

      {nav === 'transactions' && (
        <MyTransactions
          transactions={transactions}
          categories={categories}
          addIncome={addIncome}
          addMoneySpent={addMoneySpent}
          pageNav={pageNav}
        />
      )}

      {nav === 'category' && (
        <AddCategory
          categories={categories}
          addCategory={addCategory}
          pageNav={pageNav}
        />
      )}
    </div>
  )
}

export default App