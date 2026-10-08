const Navbar = ({ pageNav }) => {
  return (
    <nav>
      <button onClick={() => pageNav('home')}>
        Home
      </button>

      <button onClick={() => pageNav('category')}>
        Categories
      </button>

      <button onClick={() => pageNav('transactions')}>
        Transactions
      </button>

     
      <div>
        Michelle
      </div>
    </nav>
  )
}

export default Navbar