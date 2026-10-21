import Navbar from './navbar'
import defaultProfile from '../images/Default profile.png'
import {
  ArrowUpRight,
  ArrowDownLeft,
  ArrowRightLeft,
  PlusCircle,
  ReceiptText,
  ChevronRight
} from 'lucide-react'

const Home = ({
  accounts = [],
  transactions = [],
  budgets = [],
  goals = [],
  profile,
  pageNav
}) => {
  const totalAccountBalance = accounts.reduce((total, account) => total + Number(account.balance), 0)
  const totalBudgetedActualSpent = budgets.reduce((total, budget) => {
    const spent = transactions
      .filter(transaction => (
        transaction.type === 'expenditure' &&
        (transaction.categoryId === budget.categoryId || transaction.categoryName === budget.categoryName)
      ))
      .reduce((sum, transaction) => sum + Number(transaction.amount), 0)

    return total + spent
  }, 0)
  const currentBalance = totalAccountBalance - totalBudgetedActualSpent
  const currentSavings = goals.reduce((total, goal) => total + Number(goal.currentAmount), 0)

  // Get the 5 most recent transactions to show in the quick widget
  const recentTransactions = transactions.slice(0, 5)

  const currentDisplayPhoto = profile?.photoUrl || defaultProfile

  return (
    <div className="hydra-page-container">
      {/* Top Navbar */}
      <Navbar pageNav={pageNav} currentNav="home" profile={profile} />

      <div className="hydra-content-wrapper">
        {/* Welcome banner with clickable profile avatar */}
        <div className="welcome-banner">
          <div className="banner-left">
            <div 
              className="banner-avatar-box" 
              onClick={() => pageNav('profile')}
              role="button"
              tabIndex={0}
            >
              <img
                src={currentDisplayPhoto}
                alt="Profile"
                className="banner-avatar-img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = defaultProfile
                }}
              />
            </div>
            <div>
              <span className="banner-greeting">WELCOME BACK,</span>
              <h2 className="banner-username">{profile?.name || 'User'}</h2>
            </div>
          </div>

          <div className="banner-actions">
            <button
              type="button"
              className="hydra-btn hydra-btn-primary"
              onClick={() => pageNav('transactions')}
            >
              <PlusCircle size={16} />
              <span>Log Transaction</span>
            </button>
            <button
              type="button"
              className="hydra-btn hydra-btn-outline"
              onClick={() => pageNav('profile')}
            >
              <span>My Profile</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Current balance</span>
            <span className={`stat-value ${currentBalance >= 0 ? 'positive' : 'negative'}`}>
              R{currentBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Current savings</span>
            <span className="stat-value positive">
              R{currentSavings.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Money Out</span>
            <span className="stat-value negative">
              R{totalBudgetedActualSpent.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <div className="dash-card">
          <div className="dash-card-header">
            <div className="header-title-box">
              <ReceiptText size={18} className="header-icon" />
              <h3>Recent Spending Activity</h3>
            </div>
            <button
              type="button"
              className="card-text-link"
              onClick={() => pageNav('transactions')}
            >
              View All ({transactions.length}) <ChevronRight size={14} />
            </button>
          </div>

          <div className="recent-tx-list">
            {recentTransactions.length === 0 ? (
              <div style={{ padding: '24px 16px', textAlign: 'center', color: '#94a3b8', fontSize: '13.5px' }}>
                No transactions recorded yet. Click Log Transaction to add one.
              </div>
            ) : (
              recentTransactions.map(tx => {
                const isInc = tx.type === 'income'
                const isTrf = tx.type === 'transfer'

                return (
                  <div key={tx.id} className="recent-tx-item">
                    <div className="recent-tx-left">
                      <div className={`tx-icon-bubble ${isInc ? 'income' : isTrf ? 'transfer' : 'expense'}`}>
                        {isInc ? <ArrowUpRight size={14} /> : isTrf ? <ArrowRightLeft size={14} /> : <ArrowDownLeft size={14} />}
                      </div>
                      <div>
                        <span className="recent-tx-desc">{tx.description}</span>
                        <span className="recent-tx-meta">{tx.categoryName} • {tx.date}</span>
                      </div>
                    </div>
                    <span className={`recent-tx-amount ${isInc ? 'income' : isTrf ? 'transfer' : 'expense'}`}>
                      {isInc ? '+R' : isTrf ? '⇄ R' : '-R'}
                      {Number(tx.amount).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home