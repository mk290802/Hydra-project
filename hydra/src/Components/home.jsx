import Navbar from './navbar'

const Home = ({ categories, transactions, pageNav }) => {
  const totalIncome = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const totalSpent = transactions
    .filter(transaction => transaction.type === 'spending')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const balance = totalIncome - totalSpent

  return (
    <div>
      <Navbar pageNav={pageNav} />

      <h1>Home</h1>

      <h2>Current Balance</h2>
      <p>R{balance.toFixed(2)}</p>

      <h3>Total Income</h3>
      <p>R{totalIncome.toFixed(2)}</p>

      <h3>Total Spent</h3>
      <p>R{totalSpent.toFixed(2)}</p>

      <h2>Your Categories</h2>

      {categories.length === 0 ? (
        <div>
          <p>You have no categories yet.</p>

          <button onClick={() => pageNav('category')}>
            Add a Category
          </button>
        </div>
      ) : (
        <div>
          {categories.map(category => (
            <button key={category.id}>
              {category.icon
              } {category.name}
            </button>
          ))}
        </div>
      )}

      <button onClick={() => pageNav('transactions')}>
        Add Transaction
      </button>
    </div>
  )
}

export default Home