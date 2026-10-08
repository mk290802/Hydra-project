import Navbar from './navbar'

const Home = ({ categories, transactions, pageNav }) => {

  const totalIncome = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce(
      (total, transaction) => total + transaction.amount,
      0
    )

  const totalSpent = transactions
    .filter(transaction => transaction.type === 'spending')
    .reduce(
      (total, transaction) => total + transaction.amount,
      0
    )

  const balance = totalIncome - totalSpent

  return (
    <div>

      <Navbar pageNav={pageNav} />

      <h1>Home</h1>

      <h2>Current Balance</h2>
      <p>R{balance}</p>

      <h3>Total Income</h3>
      <p>R{totalIncome}</p>

      <h3>Total Spent</h3>
      <p>R{totalSpent}</p>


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
              {category.symbol} {category.name}
            </button>

          ))}

        </div>

      )}

    </div>
  )
}

export default Home