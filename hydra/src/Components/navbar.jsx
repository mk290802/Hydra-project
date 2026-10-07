const Navbar = ({ pageNav }) => {
  return (
    <nav>

      <button onClick={() => pageNav('home')}>
        Home
      </button>

      <button onClick={() => pageNav('Category')}>
        Category
      </button>

      <button onclick={() => pageNav('Explore')}>
        Explore
      </button>

      <button onClick={() => pageNav('Profile')}>
        Profile
      </button>
    </nav>
  )
}

export default Navbar