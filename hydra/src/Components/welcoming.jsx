import { useState } from 'react'
import './welcoming.css'
import logo from '../images/logo.png'
import { ArrowRight, User } from 'lucide-react'

const Welcoming = ({ onContinue }) => {
  const [name, setName] = useState('')

  return (
    <div className="hydra-welcome-container">
      <div className="hydra-welcome-card">
        <div className="hydra-welcome-intro">
          <div className="hydra-welcome-logo-box">
            <img src={logo} alt="Hydra" className="hydra-welcome-logo" />
          </div>
          <h1 className="hydra-welcome-title">Welcome to Hydra</h1>
        </div>

        <div className="hydra-welcome-form">
          <div className="hydra-welcome-name-field">
            <label htmlFor="welcome-name">Your name</label>
            <div className="hydra-welcome-name-input">
              <User size={16} aria-hidden="true" />
              <input
                id="welcome-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
          </div>

          <p className="hydra-welcome-tagline">Hydra has your wallet.</p>

          <button
            type="button"
            className="hydra-btn hydra-btn-primary hydra-welcome-cta"
            onClick={() => onContinue(name.trim())}
          >
            <span>Let's get your money in order!</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Welcoming
