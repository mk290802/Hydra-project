import { useMemo } from 'react'
import Navbar from './navbar'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts'

const COLORS = ['#80d3f7', '#85ea9c', '#f3c981', '#f08bbe', '#b399ee', '#f8f68f', '#f38e82', '#8f90f9eb']

const Bargraph = ({ pageNav, transactions = [], profile }) => {
  const categorySpendingData = useMemo(() => {
    const expenseTxs = transactions.filter(t => t.type === 'expenditure')
    const grouped = {}

    expenseTxs.forEach((tx) => {
      const cat = tx.categoryName && tx.categoryName !== 'Unassigned'
        ? tx.categoryName
        : 'Please add category'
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

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="reports" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Breakdown</h1>
          </div>
        </div>

        {/* Highlight Metrics */}
        <div className="stats-row mini">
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
              Monthly Category Spending Breakdown (Bargraph)
            </h3>
            <span className="data-count-tag">{transactions.length} Transactions Analyzed</span>
          </div>

          <div className="chart-render-area" style={{ width: '100%', height: 420 }}>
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
          </div>
        </div>

      </div>
    </div>
  )
}

export default Bargraph