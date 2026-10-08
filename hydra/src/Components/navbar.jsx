const Navbar = ({ pageNav }) => {
  return (
    <nav>

      <button onClick={() => pageNav('home')}>
        Home
      </button>

      <button onClick={() => pageNav('addCategory')}>
        Category
      </button>

      <button onClick={() => pageNav('explore')}>
        Explore
      </button>

      <button onClick={() => pageNav('profile')}>
        Profile
      </button>

    </nav>
  )
}

export default Navbar