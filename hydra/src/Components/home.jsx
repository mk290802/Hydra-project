import Navbar from '/workspaces/Hydra/hydra/src/Components/navbar.jsx'
import Category from '/workspaces/Hydra/hydra/src/Components/category.jsx'

const Home = () => {
 const balance = 5000
 const totalSpent = 8000
 const savings = 3000

  return (
    <div>
      <Navbar />



      <p>Current Balance :R{balance}</p>
      <p>Total Spent:R{totalSpent}</p>
      <p>Current Savings:R{savings}</p>

      <Category />
    </div>
  )
}

export default Home