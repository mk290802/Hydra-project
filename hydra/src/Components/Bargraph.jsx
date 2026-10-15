import { useState, useMemo } from 'react'
import Navbar from './navbar'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart as RechartsPie,
  Pie
} from 'recharts'
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon
} from 'lucide-react'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#f97316', '#6366f1']

const Bargraph = ({ pageNav, transactions = [], profile }) => {
  // Chart tab state: 'category' (bargraph), 'cashflow', or 'account'
  const [activeChart, setActiveChart] = useState('category') // 'category', 'cashflow', 'account'

  // 1. Spending by Category from real transactions
  const categorySpendingData = useMemo(() => {
    const expenseTxs = transactions.filter(t => t.type === 'expenditure')
    const grouped = {}

    expenseTxs.forEach((tx) => {
      const cat = tx.categoryName || 'Other'
      grouped[cat] = (grouped[cat] || 0) + Number(tx.amount)
    })

    return Object.entries(grouped)
      .map(([category, amount], idx) => ({
        category,
        amount: Math.round(amount * 100) / 100,
        color: COLORS[idx % COLORS.length]
      }))
      .sort((a, b) => b.amount - a.amount)
  }, [transactions])

  // 2. Spending by Account
  const accountSpendingData = useMemo(() => {
    const expenseTxs = transactions.filter(t => t.type === 'expenditure')
    const grouped = {}

    expenseTxs.forEach((tx) => {
      const acc = tx.accountName || 'Primary Account'
      grouped[acc] = (grouped[acc] || 0) + Number(tx.amount)
    })

    return Object.entries(grouped).map(([name, value], idx) => ({
      name,
      value: Math.round(value * 100) / 100,
      color: COLORS[idx % COLORS.length]
    }))
  }, [transactions])

  // 3. Income vs Expenditure Totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const totalExpense = transactions
    .filter(t => t.type === 'expenditure')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const cashflowComparison = [
    { name: 'Total Inflow', amount: totalIncome, fill: '#10b981' },
    { name: 'Total Outflow', amount: totalExpense, fill: '#ef4444' },
    { name: 'Net Savings', amount: Math.max(0, totalIncome - totalExpense), fill: '#3b82f6' }
  ]

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="reports" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Visual Analytics & Reports</h1>
            <p className="hydra-page-subtitle">
              Visual spending breakdowns and financial cashflow reports
            </p>
          </div>
          <div className="header-actions">
            <div className="chart-toggle-group">
              <button
                type="button"
                className={`toggle-btn ${activeChart === 'category' ? 'active' : ''}`}
                onClick={() => setActiveChart('category')}
              >
                <BarChart3 size={15} /> By Category
              </button>
              <button
                type="button"
                className={`toggle-btn ${activeChart === 'cashflow' ? 'active' : ''}`}
                onClick={() => setActiveChart('cashflow')}
              >
                <TrendingUp size={15} /> Cashflow
              </button>
              <button
                type="button"
                className={`toggle-btn ${activeChart === 'account' ? 'active' : ''}`}
                onClick={() => setActiveChart('account')}
              >
                <PieIcon size={15} /> By Account
              </button>
            </div>
          </div>
        </div>

        {/* Highlight Metrics */}
        <div className="stats-row mini">
          <div className="stat-card">
            <span className="stat-label">Total Outflow</span>
            <span className="stat-value negative">R{totalExpense.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
            <span className="stat-note">Across all expense categories</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Inflow</span>
            <span className="stat-value positive">R{totalIncome.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
            <span className="stat-note">Stipends, tutoring & bursary</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Top Expense Category</span>
            <span className="stat-value highlight">
              {categorySpendingData[0]?.category || 'None'}
            </span>
            <span className="stat-note">R{categorySpendingData[0]?.amount?.toLocaleString('en-ZA') || 0}</span>
          </div>
        </div>

        {/* Main Chart Area */}
        <div className="analytics-card">
          <div className="analytics-card-header">
            <h3>
              {activeChart === 'category' && 'Monthly Category Spending Breakdown (Bargraph)'}
              {activeChart === 'cashflow' && 'Income vs Expenditure Overview'}
              {activeChart === 'account' && 'Spending Distribution by Account'}
            </h3>
            <span className="data-count-tag">{transactions.length} Transactions Analyzed</span>
          </div>

          <div className="chart-render-area" style={{ width: '100%', height: 420 }}>
            {activeChart === 'category' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categorySpendingData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis
                    dataKey="category"
                    stroke="#9ca3af"
                    angle={-25}
                    textAnchor="end"
                    interval={0}
                    tick={{ fill: '#d1d5db', fontSize: 13 }}
                  />
                  <YAxis
                    stroke="#9ca3af"
                    tick={{ fill: '#d1d5db', fontSize: 12 }}
                    tickFormatter={(val) => `R${val}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '8px',
                      color: '#f8fafc',
                    }}
                    formatter={(val) => [`R${Number(val).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`, 'Spent']}
                  />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {categorySpendingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}

            {activeChart === 'cashflow' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cashflowComparison} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#d1d5db', fontSize: 14 }} />
                  <YAxis
                    stroke="#9ca3af"
                    tick={{ fill: '#d1d5db', fontSize: 12 }}
                    tickFormatter={(val) => `R${val}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '8px',
                      color: '#f8fafc',
                    }}
                    formatter={(val) => [`R${Number(val).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`, 'Amount']}
                  />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {cashflowComparison.map((entry, index) => (
                      <Cell key={`cf-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}

            {activeChart === 'account' && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <ResponsiveContainer width="60%" height="100%">
                  <RechartsPie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        color: '#f8fafc',
                      }}
                      formatter={(val) => [`R${Number(val).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`, 'Spent']}
                    />
                    <Pie
                      data={accountSpendingData}
                      cx="50%"
                      cy="50%"
                      outerRadius={130}
                      innerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {accountSpendingData.map((entry, index) => (
                        <Cell key={`acc-cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Breakdown List */}
        <div className="category-rank-grid">
          {categorySpendingData.map((cat, idx) => {
            const percentOfTotal = totalExpense > 0 ? Math.round((cat.amount / totalExpense) * 100) : 0
            return (
              <div key={idx} className="category-rank-card">
                <div className="rank-left">
                  <div className="rank-color-indicator" style={{ background: cat.color }}></div>
                  <div>
                    <h4 className="rank-title">{cat.category}</h4>
                    <span className="rank-percent">{percentOfTotal}% of total spend</span>
                  </div>
                </div>
                <div className="rank-amount">
                  R{cat.amount.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Bargraph