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
  Current: Building,
  Savings: PiggyBank,
  'Credit Card': CreditCard,
  Cash: Banknote,
}

const Home = ({
  accounts = [],
  transactions = [],
  budgets = [],
  goals = [],
  profile,
  pageNav
}) => {
  // 1. Calculate total positive balances (liquid assets)
  const totalAssets = accounts
    .filter(a => a.balance > 0)
    .reduce((sum, a) => sum + Number(a.balance), 0)

  // 2. Calculate debts (negative balances like credit cards)
  const totalLiabilities = accounts
    .filter(a => a.balance < 0)
    .reduce((sum, a) => sum + Math.abs(Number(a.balance)), 0)

  // 3. Overall net financial standing (Assets minus debts)
  const netWorth = totalAssets - totalLiabilities

  // 4. Sum up all money that came in (income)
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  // 5. Sum up all money that went out (expenses)
  const totalSpent = transactions
    .filter(t => t.type === 'expenditure')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  // 6. Net money left over after spending
  const netSavings = totalIncome - totalSpent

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
              title="Click to view Photo ID"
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
              <h2 className="banner-username">{profile?.name || 'Aiden Klein'}</h2>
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
            <span className="stat-label">Net Position</span>
            <span className={`stat-value ${netWorth >= 0 ? 'positive' : 'negative'}`}>
              R{netWorth.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Total funds minus liabilities</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Monthly Inflow</span>
            <span className="stat-value positive">
              +R{totalIncome.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Salary, freelance & regular income</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Monthly Spending</span>
            <span className="stat-value negative">
              -R{totalSpent.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Tracked expenses this month</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Net Monthly Balance</span>
            <span className={`stat-value ${netSavings >= 0 ? 'positive' : 'negative'}`}>
              R{netSavings.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Current monthly cash surplus</span>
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
                  Manage ({accounts.length}) <ChevronRight size={14} />
                </button>
              </div>

              <div className="accounts-summary-list">
                {accounts.map(acc => {
                  const Icon = accountTypeIcons[acc.type] || Wallet
                  const isNeg = acc.balance < 0
                  return (
                    <div
                      key={acc.id}
                      className="acc-row"
                      onClick={() => pageNav('accounts')}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="acc-row-left">
                        <div className="acc-mini-icon" style={{ background: `${acc.color || '#3b82f6'}20`, color: acc.color || '#3b82f6' }}>
                          <Icon size={16} />
                        </div>
                        <div>
                          <span className="acc-row-name">{acc.name}</span>
                          <span className="acc-row-type">{acc.type} • {acc.institution}</span>
                        </div>
                      </div>
                      <span className={`acc-row-balance ${isNeg ? 'negative' : 'positive'}`}>
                        R{Number(acc.balance).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  )
                })}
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
                {budgetProgress.map(b => (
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
                ))}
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
                {recentTransactions.map(tx => {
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
                })}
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
                {goals.slice(0, 3).map(g => {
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
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home