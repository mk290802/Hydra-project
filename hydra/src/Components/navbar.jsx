import logo from '../images/logo.png'
import defaultProfile from '../images/profile.png'
import {
  LayoutDashboard,
  Wallet,
  PieChart,
  BarChart3,
  ReceiptText,
  Tags,
  Target,
  UserCheck
} from 'lucide-react'

const Navbar = ({ pageNav, currentNav = 'home', profile }) => {
  // Use uploaded photo if set, otherwise fall back to default profile picture
  const userPhoto = profile?.photoUrl || defaultProfile
  const userName = profile?.name || 'User'

  // Main navigation items for the budgeting app 
  const navItems = [
    { key: 'home', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'accounts', label: 'Accounts', icon: Wallet },
    { key: 'budgets', label: 'Budgets', icon: PieChart },
    { key: 'transactions', label: 'Transactions', icon: ReceiptText },
    { key: 'categories', label: 'Categories', icon: Tags },
    { key: 'reports', label: 'Analytics', icon: BarChart3 },
    { key: 'goals', label: 'Goals', icon: Target },
  ]

  return (
    <header className="hydra-navbar-wrapper">
      <div className="hydra-navbar">
        {/* Brand / Logo - clicking this takes the user back to the Dashboard */}
        <div 
          className="hydra-brand"
          onClick={() => pageNav?.('home')}
          role="button"
          tabIndex={0}
          title="Hydra Budgeting - Dashboard"
        >
          <img src={logo} alt="Hydra Budgeting" className="hydra-logo-img" />
        </div>

        {/* Navigation links */}
        <nav className="hydra-nav-links" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentNav === item.key ||
              (item.key === 'categories' && currentNav === 'addCategory') ||
              (item.key === 'budgets' && currentNav === 'explore') || 
              (item.key === 'reports' && currentNav === 'category')

            return (
              <button
                key={item.key}
                type="button"
                className={`hydra-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => pageNav?.(item.key)}
              >
                <Icon size={16} className="nav-icon" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Photo ID avatar widget */}
        <div className="hydra-profile-widget">
          <button
            type="button"
            className={`hydra-photo-id-btn ${currentNav === 'profile' ? 'active' : ''}`}
            onClick={() => pageNav?.('profile')}
            title="Open Photo ID & Profile"
          >
            <div className="avatar-frame">
              <img
                src={userPhoto}
                alt="Photo ID"
                className="user-avatar-img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = defaultProfile
                }}
              />
              <span className="online-indicator" title="Active"></span>
            </div>
            <div className="user-info-text">
              <span className="user-name">{userName}</span>
              <span className="user-badge">
                <UserCheck size={11} style={{ marginRight: '3px' }} />
                Verified
              </span>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar