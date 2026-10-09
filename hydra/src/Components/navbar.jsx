import logo from '../images/logo.png';


const Navbar = ({ pageNav }) => {
  return (
    <nav>
      <img style={{ width: "10vw" }} src={logo} alt="LOGO" />

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "10vw" }} onClick={() => pageNav('home')}>
        Home
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "10vw" }} onClick={() => pageNav('addCategory')}>
        Category
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "10vw" }} onClick={() => pageNav('explore')}>
        Explore
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "10vw" }} onClick={() => pageNav('profile')}>
        Profile
      </button>

    </nav>
  )
}

export default Navbar