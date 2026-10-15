import { useState } from 'react'
import Navbar from './navbar'
import {
  PlusCircle,
  PiggyBank,
  Calendar,
  Check,
  X,
  Edit2,
  Trash2,
  TrendingUp
} from 'lucide-react'

const SavingsGoals = ({
  goals = [],
  profile,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
  onContributeGoal,
  pageNav
}) => {
  // Modal states for creating a goal, editing, and updating saved amount
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)
  const [loggingGoal, setLoggingGoal] = useState(null)

  // Form state for creating a new goal
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    targetDate: '',
    category: 'General',
    color: '#3b82f6',
  })

  // State for logging progress towards an existing goal
  const [logAmount, setLogAmount] = useState('')

  // Here I handle creating a new savings goal
  const handleCreate = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.targetAmount) return

    const newGoal = {
      id: `goal-${Date.now()}`,
      name: formData.name.trim(),
      targetAmount: Number(formData.targetAmount),
      currentAmount: Number(formData.currentAmount) || 0,
      targetDate: formData.targetDate || '2026-12-31',
      category: formData.category,
      color: formData.color,
    }

    onAddGoal(newGoal)
    setShowAddModal(false)
    setFormData({
      name: '',
      targetAmount: '',
      currentAmount: '',
      targetDate: '',
      category: 'General',
      color: '#3b82f6',
    })
  }

  // Handle editing a goal
  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editingGoal) return

    onUpdateGoal({
      ...editingGoal,
      name: editingGoal.name.trim(),
      targetAmount: Number(editingGoal.targetAmount),
      currentAmount: Number(editingGoal.currentAmount),
    })
    setEditingGoal(null)
  }

  // Handle logging money I set aside towards this goal
  const handleLogProgress = (e) => {
    e.preventDefault()
    const amount = Number(logAmount)
    if (!amount || amount <= 0 || !loggingGoal) return

    onContributeGoal(loggingGoal.id, amount)
    setLoggingGoal(null)
    setLogAmount('')
  }

  // My calculations for overall savings progress
  const totalTarget = goals.reduce((sum, g) => sum + Number(g.targetAmount), 0)
  const totalSaved = goals.reduce((sum, g) => sum + Number(g.currentAmount), 0)
  const overallProgress = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="goals" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Savings Goals Tracker</h1>
            <p className="hydra-page-subtitle">
              Set personal target amounts by a date and track how much I've put aside
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="hydra-btn hydra-btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              <PlusCircle size={16} />
              <span>Create Savings Goal</span>
            </button>
          </div>
        </div>

        {/* My summary cards for total goals and progress */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Total Targeted Savings</span>
            <span className="stat-value">R{totalTarget.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
            <span className="stat-note">Across {goals.length} active savings goals</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Amount Put Aside</span>
            <span className="stat-value positive">R{totalSaved.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
            <span className="stat-note">{overallProgress}% of target achieved</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Remaining to Reach Target</span>
            <span className="stat-value highlight">
              R{Math.max(0, totalTarget - totalSaved).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Target progress tracker</span>
          </div>
        </div>

        {/* Display all my savings goals in a card grid */}
        <div className="goals-grid">
          {goals.map((g) => {
            const percent = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100))
            const isCompleted = g.currentAmount >= g.targetAmount

            return (
              <div
                key={g.id}
                className="goal-card"
                style={{ borderTop: `4px solid ${g.color || '#3b82f6'}` }}
              >
                <div className="goal-card-header">
                  <div>
                    <h3 className="goal-title">{g.name}</h3>
                    <span className="goal-cat-badge">{g.category}</span>
                  </div>
                  <div className="goal-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="Edit Goal"
                      onClick={() => setEditingGoal(g)}
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      title="Delete Goal"
                      onClick={() => {
                        if (window.confirm(`Delete goal "${g.name}"?`)) {
                          onDeleteGoal(g.id)
                        }
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="goal-numbers-row">
                  <div>
                    <span className="num-sub">Saved So Far</span>
                    <span className="num-val positive">
                      R{Number(g.currentAmount).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="num-sub">Target Goal</span>
                    <span className="num-val">
                      R{Number(g.targetAmount).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Progress Bar showing percentage saved */}
                <div className="progress-bar-wrapper">
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${isCompleted ? 'ok' : 'primary'}`}
                      style={{ width: `${percent}%`, background: g.color || '#3b82f6' }}
                    />
                  </div>
                  <span className="progress-percent-label">{percent}%</span>
                </div>

                <div className="goal-card-footer">
                  <span className="goal-deadline">
                    <Calendar size={13} style={{ marginRight: '4px' }} />
                    Target Date: {g.targetDate || 'No date set'}
                  </span>
                  <button
                    type="button"
                    className="deposit-btn"
                    onClick={() => {
                      setLoggingGoal(g)
                      setLogAmount('')
                    }}
                    title="Record money I saved in real life"
                  >
                    <TrendingUp size={14} /> Log Savings
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Modal to Create New Goal */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Create New Savings Goal</h3>
                <button type="button" className="close-btn" onClick={() => setShowAddModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="modal-form">
                <div className="form-group">
                  <label>Goal Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Laptop Upgrade, Emergency Fund"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Target Amount (R) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      min="1"
                      placeholder="e.g. 15000.00"
                      value={formData.targetAmount}
                      onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Amount Already Saved (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="e.g. 2000.00"
                      value={formData.currentAmount}
                      onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Target Date</label>
                    <input
                      type="date"
                      value={formData.targetDate}
                      onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Category</label>
                    <input
                      type="text"
                      placeholder="e.g. Education, Emergency, Gear"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Accent Color</label>
                  <div className="color-picker-row">
                    {['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'].map((col) => (
                      <button
                        key={col}
                        type="button"
                        className={`color-swatch ${formData.color === col ? 'selected' : ''}`}
                        style={{ background: col }}
                        onClick={() => setFormData({ ...formData, color: col })}
                      />
                    ))}
                  </div>
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} /> Save Goal
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal to Edit Goal */}
        {editingGoal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Edit Goal: {editingGoal.name}</h3>
                <button type="button" className="close-btn" onClick={() => setEditingGoal(null)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="modal-form">
                <div className="form-group">
                  <label>Goal Name</label>
                  <input
                    type="text"
                    required
                    value={editingGoal.name}
                    onChange={(e) => setEditingGoal({ ...editingGoal, name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Target Amount (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={editingGoal.targetAmount}
                      onChange={(e) => setEditingGoal({ ...editingGoal, targetAmount: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Current Amount Saved (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={editingGoal.currentAmount}
                      onChange={(e) => setEditingGoal({ ...editingGoal, currentAmount: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} /> Update Goal
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setEditingGoal(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal to Log Savings Progress */}
        {loggingGoal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Log Savings for: {loggingGoal.name}</h3>
                <button type="button" className="close-btn" onClick={() => setLoggingGoal(null)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleLogProgress} className="modal-form">
                <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 10px 0' }}>
                  Record the money you put aside towards this target in real life.
                </p>

                <div className="form-group">
                  <label>Additional Amount Saved (R) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    min="1"
                    placeholder="e.g. 500.00"
                    value={logAmount}
                    onChange={(e) => setLogAmount(e.target.value)}
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <PiggyBank size={16} /> Record Amount
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setLoggingGoal(null)}>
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

export default SavingsGoals
