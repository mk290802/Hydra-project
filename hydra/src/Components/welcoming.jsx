import { useState } from 'react'
import './welcoming.css'
import logo from '../images/logo.png'
import { ArrowRight, ShieldCheck, Wallet, Sparkles, User } from 'lucide-react'

const Welcoming = ({ onContinue }) => {
  const [name, setName] = useState('')

  return (
    <div className="hydra-welcome-container">
      <div className="hydra-welcome-card">
        <div className="hydra-welcome-logo-box">
          <img src={logo} alt="Hydra" className="hydra-welcome-logo" />
        </div>

        <div className="hydra-welcome-badge">
          <Sparkles size={14} />
          <span>Personal Budget & Finance Tracker</span>
        </div>

        <h1 className="hydra-welcome-title">Welcome to Hydra</h1>
        <p className="hydra-welcome-subtitle">
          Take complete control of your finances. Track multiple accounts, monitor spending categories, set savings targets, and balance your monthly budget with ease.
        </p>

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

        <div className="hydra-welcome-features">
          <div className="welcome-feature-item">
            <div className="feature-icon-circle">
              <Wallet size={18} />
            </div>
            <div className="feature-text">
              <span className="feature-title">Multi-Account Management</span>
              <span className="feature-desc">Bank accounts, physical cash, and chequing in one place</span>
            </div>
          </div>
          <div className="welcome-feature-item">
            <div className="feature-icon-circle">
              <ShieldCheck size={18} />
            </div>
            <div className="feature-text">
              <span className="feature-title">Private & Client-First</span>
              <span className="feature-desc">Your financial records stay secure in your browser</span>
            </div>
          </div>
        </div>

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
  )
}

export default Welcoming
