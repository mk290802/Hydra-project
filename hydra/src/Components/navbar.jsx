
import { NavLink, useNavigate } from 'react-router'
import logo from '../images/logo.png'
import defaultProfile from '../images/profile.png'
import {
  LayoutDashboard,
  Wallet,
  PieChart,
  BarChart3,
  ReceiptText,
  Tags,
  Target
} from 'lucide-react'

const Navbar = ({ profile }) => {
  const userPhoto = profile?.photoUrl || defaultProfile
  const userName = profile?.name || 'User'
  const navigate = useNavigate()

  const navItems = [
    { key: 'home', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { key: 'accounts', label: 'Accounts', path: '/accounts', icon: Wallet },
    { key: 'budgets', label: 'Budgets', path: '/budgets', icon: PieChart },
    { key: 'transactions', label: 'Transactions', path: '/transactions', icon: ReceiptText },
    { key: 'categories', label: 'Categories', path: '/categories', icon: Tags },
    { key: 'analytics', label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { key: 'goals', label: 'Goals', path: '/goals', icon: Target },
  ]

  return (
    <header className="hydra-navbar-wrapper">
      <div className="hydra-navbar">
        <div
          className="hydra-brand"
          onClick={() => navigate('/dashboard')}
          role="button"
          tabIndex={0}
          title="Hydra Budgeting - Dashboard"
        >
          <img src={logo} alt="Hydra Budgeting" className="hydra-logo-img" />
        </div>

        <nav className="hydra-nav-links" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.key}
                to={item.path}
                end={item.path === '/dashboard'}
                className={({ isActive }) =>
                  `hydra-nav-btn ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={16} className="nav-icon" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="hydra-profile-widget">
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `hydra-photo-id-btn ${isActive ? 'active' : ''}`
            }
            title="Open Photo ID & Profile"
          >
            <div className="avatar-frame">
              <img
                src={userPhoto}
                alt="Photo ID"
                className="user-avatar-img"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = defaultProfile
                }}
              />
              <span className="online-indicator" title="Active"></span>
            </div>
            <div className="user-info-text">
              <span className="user-name">{userName}</span>
            </div>
          </NavLink>
        </div>
      </div>
    </header>
  )
}

export default Navbar
