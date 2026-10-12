import logo from '../images/logo.png';
import profile from '../images/profile.png';
import {useState} from 'react'

const Navbar = ({ pageNav }) => {
  const [text,setText]= useState ('')
  return (
    <nav>
      <input type="text" value={text} onChange={(e)=> setText (e.target.value)} />
      <img style={{ width: "30vw", position:"relative", left:"1vw" }} src={logo} alt="LOGO" />

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "5vw" }} onClick={() => pageNav('home')}>
        Home
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "5vw" }} onClick={() => pageNav('addCategory')}>
        Category
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "5vw" }} onClick={() => pageNav('explore')}>
        Explore
      </button>

      <button style={{ width: "10vw", margin: "10px", position: "relative", left: "5vw" }} onClick={() => pageNav('profile')}>
        Profile
      </button>
      <img style={{ width: "10vw", height:"10vw", borderRadius:"50%", onjectFit: "cover", marginLef}} src={profile} alt="PROFILE" />
     
    </nav>
  )
}

export default Navbar