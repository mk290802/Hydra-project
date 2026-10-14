import logo from '../images/logo.png';
import profile from '../images/profile.png';


const Navbar = ({ pageNav }) => {

  return (
    <nav>
      <img style={{ width: "20vw", position: "relative", left: "1vw" }} src={logo} alt="LOGO" />

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "5vw", top: "-3vw" }} onClick={() => pageNav('home')}>
        Home
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: " 5vw", top: "-3vw" }} onClick={() => pageNav('addCategory')}>
        Category
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "5vw", top: "-3vw" }} onClick={() => pageNav('explore')}>
        Explore
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "5vw", top: "-3vw" }} onClick={() => pageNav('profile')}>
        Profile
      </button>
      <img style={{ width: "10vw", height: "10vw", borderRadius: "50%", onjectFit: "cover", marginLeft: "10vw", top: "-3vw" }} src={profile} alt="PROFILE" />

    </nav>
  )
}

export default Navbar