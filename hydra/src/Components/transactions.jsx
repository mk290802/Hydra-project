import { useState } from 'react'
import Navbar from './navbar'

const MyTransactions = ({
  transactions,
  categories,
  addIncome,
  addMoneySpent,
  pageNav
}) => {

  const [income, setIncome] = useState('')
  const [incomeType, setIncomeType] = useState('')

  const [spendingAmount, setSpendingAmount] = useState('')
  const [spendingCategory, setSpendingCategory] = useState('')


  const handleIncome = (event) => {
    event.preventDefault()

    if (income === '' || incomeType === '') {
      return
    }

    addIncome(income, incomeType)

    setIncome('')
    setIncomeType('')
  }


  const handleSpending = (event) => {
    event.preventDefault()

    if (spendingAmount === '' || spendingCategory === '') {
      return
    }

    addMoneySpent(spendingAmount, spendingCategory)

    setSpendingAmount('')
    setSpendingCategory('')
  }


  return (
    <div>

      <Navbar pageNav={pageNav} />

      <h1>Manage Transactions</h1>


      <h2>Add Income</h2>

      <form onSubmit={handleIncome}>

        <label>
          Amount
        </label>

        <input
          
          type="text"
        
          value={income}
          onChange={(event) =>
            setIncome(event.target.value)
          }
        />


        <label>
          Add Income Type
        </label>

        <select
          value={incomeType}
          onChange={(event) =>
            setIncomeType(event.target.value)
          }
        >

          <option value="">
            Select Type
          </option>

          

          <option value="Cheque">
            Cheque
          </option>

          <option value="Savings">
            Savings
          </option>

          <option value="Cash">
            Cash
          </option>

        

        </select>


        <button type="submit">
          Add Income
        </button>

      </form>


      <h2>Add your spending limit</h2>

      <form onSubmit={handleSpending}>

        <label>
          Amount
        </label>

        <input
          type="text"
         
          value={spendingAmount}
          onChange={(event) =>
            setSpendingAmount(event.target.value)
          }
        />


        <label>
          Category
        </label>

        <select
          value={spendingCategory}
          onChange={(event) =>
            setSpendingCategory(event.target.value)
          }
        >

          <option value="">
            Select category
          </option>

          {categories.map(category => (
            <option
              key={category.id}
              value={category.name}
            >
              {category.symbol} {category.name}
            </option>
          ))}

        </select>


        <button type="submit">
          Add spending limit
        </button>

      </form>


      <h2>Transaction History</h2>

      {transactions.length === 0 ? (

        <p>You dont have any transactions yet</p>

      ) : (

        <div>

          {transactions.map(transaction => (

            <div key={transaction.id}>

              {transaction.type === 'income' ? (

                <p>
                  + R{transaction.amount} — {transaction.source}
                </p>

              ) : (

                <p>
                  - R{transaction.amount} — {transaction.category}
                </p>

              )}

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default MyTransactions