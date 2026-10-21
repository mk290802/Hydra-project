import Navbar from './navbar'
import defaultProfile from '../images/profile.png'
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowRightLeft,
  PlusCircle,
  PiggyBank,
  AlertTriangle,
  ReceiptText,
  CreditCard,
  Building,
  Banknote,
  ChevronRight
} from 'lucide-react'

// Match icon to account type
const accountTypeIcons = {
  Bank: Building,
  Current: Building,
  Savings: PiggyBank,
  'Credit Card': CreditCard,
  Cash: Banknote,
}

const getAccountTypeLabel = (type) => (
  type === 'Cash' || type === 'Savings' ? type : 'Bank'
)

const Home = ({
  accounts = [],
  transactions = [],
  budgets = [],
  goals = [],
  profile,
  pageNav
}) => {
  // 1. Sum up all money that came in (income)
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  // 2. Sum up all money that went out (expenses)
  const totalSpent = transactions
    .filter(t => t.type === 'expenditure')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  // 3. Current balance: total positive account balances, or net income minus expenses cashflow
  const totalAccountBalance = accounts.reduce((sum, a) => sum + Number(a.balance), 0)
  const currentBalance = totalAccountBalance !== 0 ? totalAccountBalance : (totalIncome - totalSpent)

  const accountGroups = ['Bank', 'Cash', 'Savings']
    .map(type => {
      const groupAccounts = accounts.filter(account => getAccountTypeLabel(account.type) === type)
      return {
        type,
        balance: groupAccounts.reduce((total, account) => total + Number(account.balance), 0),
      }
    })
    .filter(group => accounts.some(account => getAccountTypeLabel(account.type) === group.type))

  // 4. Current savings: total accumulated across savings goals and savings accounts
  const totalGoalsSavings = goals.reduce((sum, g) => sum + Number(g.currentAmount), 0)
  const savingsAccountsBalance = accounts
    .filter(a => a.type === 'Savings')
    .reduce((sum, a) => sum + Number(a.balance), 0)
  const currentSavings = totalGoalsSavings + savingsAccountsBalance

  // Get the 5 most recent transactions to show in the quick widget
  const recentTransactions = transactions.slice(0, 5)

  // Calculate budget spending progress for the top 4 budgeted categories
  const budgetProgress = budgets.slice(0, 4).map(b => {
    const spent = transactions
      .filter(t => t.type === 'expenditure' && (t.categoryId === b.categoryId || t.categoryName === b.categoryName))
      .reduce((sum, t) => sum + Number(t.amount), 0)
    const limit = Number(b.monthlyLimit)
    const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0
    return { ...b, spent, limit, percent, isOver: spent > limit }
  })

  const currentDisplayPhoto = profile?.photoUrl || defaultProfile

  return (
    <div className="hydra-page-container">
      {/* Top Navbar */}
      <Navbar pageNav={pageNav} currentNav="home" profile={profile} />

      <div className="hydra-content-wrapper">
        {/* Welcome Banner with clickable Photo ID avatar */}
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
                alt="Photo ID"
                className="banner-avatar-img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = defaultProfile
                }}
              />
              <span className="banner-role-badge">ID</span>
            </div>
            <div>
              <span className="banner-greeting">WELCOME BACK,</span>
              <h2 className="banner-username">{profile?.name || 'User'}</h2>
              <span className="banner-course-info">
                Personal Budget & Finance Tracker
              </span>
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
              <span>View Photo ID</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Financial Summary Cards */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Current balance</span>
            <span className={`stat-value ${currentBalance >= 0 ? 'positive' : 'negative'}`}>
              R{currentBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Available liquid funds & net balance</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Current savings</span>
            <span className="stat-value positive">
              R{currentSavings.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Accumulated across savings goals & accounts</span>
          </div>
        </div>

        {/* Two-Column Dashboard Widgets */}
        <div className="dashboard-grid">
          {/* LEFT: Accounts Balances & Category Budget Limits */}
          <div className="dash-col">
            {/* Account Balances Widget */}
            <div className="dash-card">
              <div className="dash-card-header">
                <div className="header-title-box">
                  <Wallet size={18} className="header-icon" />
                  <h3>Account Balances</h3>
                </div>
                <button
                  type="button"
                  className="card-text-link"
                  onClick={() => pageNav('accounts')}
                >
                  Manage ({accountGroups.length}) <ChevronRight size={14} />
                </button>
              </div>

              <div className="accounts-summary-list">
                {accountGroups.length === 0 ? (
                  <div style={{ padding: '24px 16px', textAlign: 'center', color: '#94a3b8', fontSize: '13.5px' }}>
                    No accounts registered yet. Click Manage to add an account.
                  </div>
                ) : (
                  accountGroups.map(group => {
                    const Icon = accountTypeIcons[group.type] || Wallet
                    const isNeg = group.balance < 0
                    return (
                      <div
                        key={group.type}
                        className="acc-row"
                        onClick={() => pageNav('accounts')}
                        role="button"
                        tabIndex={0}
                      >
                        <div className="acc-row-left">
                          <div className="acc-mini-icon" style={{ background: '#3b82f620', color: '#3b82f6' }}>
                            <Icon size={16} />
                          </div>
                          <div>
                            <span className="acc-row-name">{group.type}</span>
                          </div>
                        </div>
                        <span className={`acc-row-balance ${isNeg ? 'negative' : 'positive'}`}>
                          R{group.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    )
                  })
                )}
              </div>
            </div>

            {/* Monthly Budget Limits Widget */}
            <div className="dash-card">
              <div className="dash-card-header">
                <div className="header-title-box">
                  <AlertTriangle size={18} className="header-icon" />
                  <h3>Category Budgets Overview</h3>
                </div>
                <button
                  type="button"
                  className="card-text-link"
                  onClick={() => pageNav('budgets')}
                >
                  Full Table <ChevronRight size={14} />
                </button>
              </div>

              <div className="budget-summary-list">
                {budgetProgress.length === 0 ? (
                  <div style={{ padding: '24px 16px', textAlign: 'center', color: '#94a3b8', fontSize: '13.5px' }}>
                    No budget limits configured yet. Click Full Table to create a budget.
                  </div>
                ) : (
                  budgetProgress.map(b => (
                    <div key={b.id} className="budget-row-item">
                      <div className="budget-row-header">
                        <span className="budget-row-cat">{b.categoryName}</span>
                        <span className="budget-row-amounts">
                          R{b.spent.toLocaleString('en-ZA')} / R{b.limit.toLocaleString('en-ZA')}
                        </span>
                      </div>
                      <div className="progress-bar-wrapper">
                        <div className="progress-track">
                          <div
                            className={`progress-fill ${b.isOver ? 'over' : b.percent > 80 ? 'warning' : 'ok'}`}
                            style={{ width: `${Math.min(b.percent, 100)}%` }}
                          />
                        </div>
                        <span className="progress-percent-label">{b.percent}%</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Recent Transactions & Savings Goals */}
          <div className="dash-col">
            {/* Recent Transactions Widget */}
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

            {/* Savings Goals Widget */}
            <div className="dash-card">
              <div className="dash-card-header">
                <div className="header-title-box">
                  <PiggyBank size={18} className="header-icon" />
                  <h3>My Savings Targets</h3>
                </div>
                <button
                  type="button"
                  className="card-text-link"
                  onClick={() => pageNav('goals')}
                >
                  Goals ({goals.length}) <ChevronRight size={14} />
                </button>
              </div>

              <div className="dash-goals-list">
                {goals.length === 0 ? (
                  <div style={{ padding: '24px 16px', textAlign: 'center', color: '#94a3b8', fontSize: '13.5px' }}>
                    No savings targets created yet. Click Goals to start saving.
                  </div>
                ) : (
                  goals.slice(0, 3).map(g => {
                    const percent = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100))
                    return (
                      <div key={g.id} className="goal-mini-item">
                        <div className="goal-mini-header">
                          <span className="goal-mini-name">{g.name}</span>
                          <span className="goal-mini-num">
                            R{Number(g.currentAmount).toLocaleString('en-ZA')} / R{Number(g.targetAmount).toLocaleString('en-ZA')}
                          </span>
                        </div>
                        <div className="progress-bar-wrapper">
                          <div className="progress-track">
                            <div
                              className="progress-fill primary"
                              style={{ width: `${percent}%`, background: g.color || '#3b82f6' }}
                            />
                          </div>
                          <span className="progress-percent-label">{percent}%</span>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home