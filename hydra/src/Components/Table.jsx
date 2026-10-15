import { useState } from 'react'
import Navbar from './navbar'
import {
  PlusCircle,
  Edit2,
  Trash2,
  Check,
  X,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react'

const BudgetTable = ({
  pageNav,
  budgets = [],
  categories = [],
  transactions = [],
  profile,
  onAddBudget,
  onUpdateBudget,
  onDeleteBudget,
}) => {
  // Modal states for adding and editing category budgets
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingBudget, setEditingBudget] = useState(null)

  // Add budget state
  const availableCategories = categories.filter(
    c => c.type === 'expenditure' && !budgets.some(b => b.categoryId === c.id)
  )

  const [formData, setFormData] = useState({
    categoryId: availableCategories[0]?.id || categories.find(c => c.type === 'expenditure')?.id || '',
    monthlyLimit: '',
    period: 'Monthly',
  })

  // Calculate actual spending per category from transactions
  const budgetRows = budgets.map((b) => {
    const category = categories.find(c => c.id === b.categoryId)
    const actualSpent = transactions
      .filter(t => t.type === 'expenditure' && (t.categoryId === b.categoryId || t.categoryName === b.categoryName))
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const planned = Number(b.monthlyLimit)
    const remaining = planned - actualSpent
    const percent = planned > 0 ? Math.round((actualSpent / planned) * 100) : 0
    const isOver = remaining < 0

    return {
      ...b,
      symbol: category?.symbol || '🏷️',
      categoryName: category?.name || b.categoryName,
      planned,
      actualSpent,
      remaining,
      percent,
      isOver,
    }
  })

  const totalPlanned = budgetRows.reduce((sum, r) => sum + r.planned, 0)
  const totalSpent = budgetRows.reduce((sum, r) => sum + r.actualSpent, 0)
  const totalRemaining = totalPlanned - totalSpent
  const overallPercent = totalPlanned > 0 ? Math.round((totalSpent / totalPlanned) * 100) : 0

  // Handle Add Budget
  const handleAdd = (e) => {
    e.preventDefault()
    if (!formData.categoryId || !formData.monthlyLimit) return

    const category = categories.find(c => c.id === formData.categoryId)
    const newBudget = {
      id: `bud-${Date.now()}`,
      categoryId: formData.categoryId,
      categoryName: category ? category.name : 'Custom',
      monthlyLimit: Number(formData.monthlyLimit),
      period: formData.period || 'Monthly',
    }

    onAddBudget(newBudget)
    setShowAddModal(false)
    setFormData({
      categoryId: availableCategories[1]?.id || '',
      monthlyLimit: '',
      period: 'Monthly',
    })
  }

  // Handle Edit Budget
  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editingBudget) return

    onUpdateBudget({
      ...editingBudget,
      monthlyLimit: Number(editingBudget.monthlyLimit),
    })
    setEditingBudget(null)
  }

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="budgets" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Budgets & Limits</h1>
            <p className="hydra-page-subtitle">
              Planned limits vs actual spending per category 
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="hydra-btn hydra-btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              <PlusCircle size={16} />
              <span>Set Category Budget</span>
            </button>
          </div>
        </div>

        {/* Overall Budget Health */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Total Monthly Budget</span>
            <span className="stat-value">R{totalPlanned.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
            <span className="stat-note">Across {budgets.length} budgeted categories</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Actual Spent</span>
            <span className="stat-value negative">R{totalSpent.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
            <span className="stat-note">{overallPercent}% of total allocation used</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Remaining Safe to Spend</span>
            <span className={`stat-value ${totalRemaining >= 0 ? 'positive' : 'negative'}`}>
              R{totalRemaining.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </span>
            <span className="stat-note">
              {totalRemaining >= 0 ? 'Overall within limits' : 'Over budget threshold!'}
            </span>
          </div>
        </div>

        {/* Planned vs Actual Table */}
        <div className="hydra-table-container">
          <table className="hydra-data-table">
            <thead>
              <tr>
                <th>Category</th>
                <th style={{ textAlign: 'right' }}>Planned Limit</th>
                <th style={{ textAlign: 'right' }}>Actual Spent</th>
                <th style={{ textAlign: 'right' }}>Remaining</th>
                <th style={{ width: '220px' }}>Budget Utilization</th>
                <th style={{ textAlign: 'center' }}>Status</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {budgetRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-table-cell">
                    No category budgets defined yet. Click "Set Category Budget" to create your first limit.
                  </td>
                </tr>
              ) : (
                budgetRows.map((item) => {
                  return (
                    <tr key={item.id}>
                      <td className="font-semibold">
                        <span style={{ marginRight: '8px' }}>{item.symbol}</span>
                        {item.categoryName}
                      </td>
                      <td style={{ textAlign: 'right' }} className="mono">
                        R{item.planned.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                      </td>
                      <td style={{ textAlign: 'right' }} className="mono text-muted">
                        R{item.actualSpent.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                      </td>
                      <td
                        style={{ textAlign: 'right' }}
                        className={`mono font-semibold ${item.isOver ? 'negative' : 'positive'}`}
                      >
                        R{item.remaining.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                      </td>
                      <td>
                        <div className="progress-bar-wrapper">
                          <div className="progress-track">
                            <div
                              className={`progress-fill ${item.isOver ? 'over' : item.percent > 80 ? 'warning' : 'ok'}`}
                              style={{ width: `${Math.min(item.percent, 100)}%` }}
                            />
                          </div>
                          <span className="progress-percent-label">{item.percent}%</span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        {item.isOver ? (
                          <span className="badge-danger">
                            <AlertTriangle size={12} style={{ marginRight: '4px' }} />
                            Over Limit
                          </span>
                        ) : (
                          <span className="badge-success">
                            <CheckCircle2 size={12} style={{ marginRight: '4px' }} />
                            On Track
                          </span>
                        )}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="icon-btn"
                            title="Edit Budget"
                            onClick={() => setEditingBudget(item)}
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn danger"
                            title="Delete Budget"
                            onClick={() => {
                              if (window.confirm(`Delete budget for "${item.categoryName}"?`)) {
                                onDeleteBudget(item.id)
                              }
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
            <tfoot>
              <tr>
                <td className="font-bold">Total Planned vs Actual</td>
                <td style={{ textAlign: 'right' }} className="mono font-bold">
                  R{totalPlanned.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                </td>
                <td style={{ textAlign: 'right' }} className="mono font-bold">
                  R{totalSpent.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                </td>
                <td
                  style={{ textAlign: 'right' }}
                  className={`mono font-bold ${totalRemaining >= 0 ? 'positive' : 'negative'}`}
                >
                  R{totalRemaining.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                </td>
                <td>
                  <div className="progress-bar-wrapper">
                    <div className="progress-track">
                      <div
                        className={`progress-fill ${totalRemaining < 0 ? 'over' : overallPercent > 80 ? 'warning' : 'ok'}`}
                        style={{ width: `${Math.min(overallPercent, 100)}%` }}
                      />
                    </div>
                    <span className="progress-percent-label">{overallPercent}%</span>
                  </div>
                </td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* SET BUDGET MODAL */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Set Monthly Category Budget</h3>
                <button type="button" className="close-btn" onClick={() => setShowAddModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAdd} className="modal-form">
                <div className="form-group">
                  <label>Select Category *</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  >
                    {categories
                      .filter(c => c.type === 'expenditure')
                      .map(c => (
                        <option key={c.id} value={c.id}>
                          {c.symbol} {c.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Monthly Spending Limit (R) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      min="1"
                      placeholder="e.g. 3500.00"
                      value={formData.monthlyLimit}
                      onChange={(e) => setFormData({ ...formData, monthlyLimit: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Budget Period</label>
                    <select
                      value={formData.period}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                    >
                      <option value="Monthly">Monthly</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Annual">Annual</option>
                    </select>
                  </div>
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} /> Save Budget Limit
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* EDIT BUDGET MODAL */}
        {editingBudget && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Edit Budget: {editingBudget.categoryName}</h3>
                <button type="button" className="close-btn" onClick={() => setEditingBudget(null)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="modal-form">
                <div className="form-group">
                  <label>Monthly Spending Limit (R)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    min="1"
                    value={editingBudget.monthlyLimit}
                    onChange={(e) => setEditingBudget({ ...editingBudget, monthlyLimit: e.target.value })}
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} /> Update Budget
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setEditingBudget(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BudgetTable
