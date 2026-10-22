import { useState } from 'react'

import {
  Edit2,
  Trash2,
  Check,
  X,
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
  // Modal state for editing category budgets
  const [editingBudget, setEditingBudget] = useState(null)

  // All expenditure categories drive the table rows.
  // A row exists for every expenditure category, whether a budget is set or not.
  const expenditureCategories = categories.filter(c => c.type === 'expenditure')

  const budgetRows = expenditureCategories.map((category) => {
    // Find an existing budget for this category (match by name)
    const budget = budgets.find(
      b => b.categoryId === category.id || b.categoryName === category.name
    )

    const actualSpent = transactions
      .filter(t => t.type === 'expenditure' && (t.categoryId === category.id || t.categoryName === category.name))
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const planned = budget ? Number(budget.monthlyLimit) : 0
    const remaining = planned - actualSpent
    const percent = planned > 0 ? Math.round((actualSpent / planned) * 100) : 0
    const isOver = planned > 0 && remaining < 0

    return {
      // If no budget exists yet, keep a null id so we know it's unset
      id: budget?.id || `unset-${category.id}`,
      categoryId: category.id,
      categoryName: category.name,
      symbol: category.symbol || '🏷️',
      monthlyLimit: planned,
      period: budget?.period || 'Monthly',
      hasBudget: Boolean(budget),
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

  // Handle Edit Budget (also used to set an initial budget for an unset row)
  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editingBudget) return

    const isExisting = budgets.some(b => b.id === editingBudget.id)

    if (isExisting) {
      onUpdateBudget({
        ...editingBudget,
        monthlyLimit: Number(editingBudget.monthlyLimit),
      })
    } else {
      // Create a new budget for a category that didn't have one
      onAddBudget({
        id: `bud-${Date.now()}`,
        categoryId: editingBudget.categoryId,
        categoryName: editingBudget.categoryName,
        monthlyLimit: Number(editingBudget.monthlyLimit),
        period: editingBudget.period || 'Monthly',
      })
    }
    setEditingBudget(null)
  }

  return (
    <div className="hydra-page-container">
      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Manage Budgets</h1>
          </div>
        </div>

        {/* Total Monthly Budget */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Total Monthly Budget</span>
            <span className="stat-value">R{totalPlanned.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Remaining to Spend</span>
            <span className={`stat-value ${totalRemaining >= 0 ? 'positive' : 'negative'}`}>
              R{totalRemaining.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Planned vs Actual Table */}
        <div className="hydra-table-container">
          <table className="hydra-data-table">
            <thead>
              <tr>
                <th>Category</th>
                <th style={{ textAlign: 'right' }}>My Budget</th>
                <th style={{ textAlign: 'right' }}>Money Spent</th>
                <th style={{ textAlign: 'right' }}>Remaining</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {budgetRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-table-cell">
                    No expenditure categories defined yet. Add categories to see them here.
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
                        {item.hasBudget
                          ? `R${item.planned.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`
                          : <span className="text-muted">Not set</span>}
                      </td>
                      <td style={{ textAlign: 'right' }} className="mono text-muted">
                        R{item.actualSpent.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                      </td>
                      <td
                        style={{ textAlign: 'right' }}
                        className={`mono font-semibold ${
                          !item.hasBudget ? '' : item.isOver ? 'negative' : 'positive'
                        }`}
                      >
                        {item.hasBudget
                          ? `R${item.remaining.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`
                          : <span className="text-muted">—</span>}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="icon-btn"
                            title={item.hasBudget ? 'Edit Budget' : 'Set Budget'}
                            onClick={() => setEditingBudget(item)}
                          >
                            <Edit2 size={14} />
                          </button>
                          {item.hasBudget && (
                            <button
                              type="button"
                              className="icon-btn danger"
                              title="Delete Budget"
                              onClick={() => onDeleteBudget(item.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* EDIT / SET BUDGET MODAL */}
        {editingBudget && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>
                  {budgets.some(b => b.id === editingBudget.id)
                    ? `Edit Budget: ${editingBudget.categoryName}`
                    : `Set Budget: ${editingBudget.categoryName}`}
                </h3>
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
                    value={editingBudget.monthlyLimit || ''}
                    onChange={(e) => setEditingBudget({ ...editingBudget, monthlyLimit: e.target.value })}
                  />
                </div>

                {!budgets.some(b => b.id === editingBudget.id) && (
                  <div className="form-group">
                    <label>Budget Period</label>
                    <select
                      value={editingBudget.period || 'Monthly'}
                      onChange={(e) => setEditingBudget({ ...editingBudget, period: e.target.value })}
                    >
                      <option value="Monthly">Monthly</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Annual">Annual</option>
                    </select>
                  </div>
                )}

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} />
                    {budgets.some(b => b.id === editingBudget.id) ? 'Update Budget' : 'Save Budget'}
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