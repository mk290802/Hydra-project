import Navbar from './navbar'

const Home = ({
  categories,
  updateSpent,
  pageNav,
  selectCategory,
  selectedCategory,
  backToCategories
}) => {

  const totalBudget = categories.reduce(
    (total, category) => total + category.budget,
    0
  )

  const moneySpent = categories.reduce(
    (total, category) => total + category.spent,
    0
  )

  const balance = totalBudget - moneySpent

  // Find the latest version of the selected category
  const currentCategory = selectedCategory
    ? categories.find(category => category.id === selectedCategory.id)
    : null

  return (
    <div>

      <Navbar pageNav={pageNav} />

      <h1>Home</h1>

      <h2>Current Balance</h2>
      <p>R{balance}</p>

      <h3>Your Budget</h3>
      <p>R{totalBudget}</p>

      <h3>Money Spent</h3>
      <p>R{moneySpent}</p>


      {currentCategory ? (

        // CATEGORY DETAILS
        <div>

          <button onClick={clearSelectedCategory}>
            Back to Categories
          </button>

          <h2>
            {currentCategory.symbol} {currentCategory.name}
          </h2>

          <p>
            Budget: R{currentCategory.budget}
          </p>

          <p>
            Amount Spent: R{currentCategory.spent}
          </p>

          <p>
            Remaining: R{currentCategory.budget - currentCategory.spent}
          </p>

          <h3>Update Amount Spent</h3>

          <input
            type="number"
            placeholder="Enter total amount spent"
            value={currentCategory.spent}
            onChange={(event) =>
              updateSpent(
                currentCategory.id,
                event.target.value
              )
            }
          />

        </div>

      ) : (

        // CATEGORY BUTTONS
        <div>

          <h2>Your Categories</h2>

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

                <button
                  key={category.id}
                  onClick={() => selectCategory(category)}
                >

                  {category.symbol} {category.name}

                </button>

              ))}

            </div>

          )}

        </div>

      )}

    </div>
  )
}

export default Home