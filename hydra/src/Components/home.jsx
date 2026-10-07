import Navbar from './Navbar'

const Home = ({ categories, updateSpent, pageNav }) => {

  const totalBudget = categories.reduce(
    (total, category) => total + category.budget,
    0
  )

  const moneySpent = categories.reduce(
    (total, category) => total + category.spent,
    0
  )

  const balance = totalBudget - moneySpent

  return (
    <div>

      <Navbar pageNav={pageNav} />

      

      <div>
        <h2>Current Balance</h2>
        <p>R{balance}</p>
      </div>

      <div>
        <h3>Your Budget</h3>
        <p>R{totalBudget}</p>

        <h3>Money Spent</h3>
        <p>R{moneySpent}</p>
      </div>

    

      {categories.length === 0 ? (
        <div>
          <p>You have no categories yet.</p>

          <button onClick={() => pageNav('addCategory')}>
            Please Add a Category
          </button>
        </div>
      ) : (

        <div>

          {categories.map(category => (

            <div key={category.id}>

              <h3>{category.name}</h3>

              <p>
                Budget: R{category.budget}
              </p>

              <p>
                Money Spent: R{category.spent}
              </p>

              <p>
                Balance: R{category.budget - category.spent}
              </p>

              <input
                type="number"
            
                onChange={(event) =>
                  updateSpent(category.id, event.target.value)
                }
              />

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default Home