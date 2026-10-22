
import { Outlet, useLocation } from 'react-router'
import Navbar from './navbar'
//connecting our pages
const HydraLayout = ({ profile, error, setError }) => {
  const location = useLocation()

  const currentNav =
    location.pathname === '/dashboard' ? 'home' :
    location.pathname === '/' ? 'home' :
    location.pathname.startsWith('/accounts') ? 'accounts' :
    location.pathname.startsWith('/budgets') ? 'budgets' :
    location.pathname.startsWith('/transactions') ? 'transactions' :
    location.pathname.startsWith('/categories') ? 'categories' :
    location.pathname.startsWith('/analytics') ? 'analytics' :
    location.pathname.startsWith('/goals') ? 'goals' :
    location.pathname.startsWith('/profile') ? 'profile' : 'home'

  return (
    <div className="hydra-app">
      {error && (
        <div role="alert" className="error-message">
          {error}
          <button onClick={() => setError('')}>Dismiss</button>
        </div>
      )}

      <Navbar profile={profile} currentNav={currentNav} />

      <Outlet />
    </div>
  )
}

export default HydraLayout
