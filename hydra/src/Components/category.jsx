import { useState } from 'react'
import Navbar from './navbar'
import {
  PlusCircle,
  Edit2,
  Trash2,
  Check,
  X,
  ArrowDownLeft,
  ArrowUpRight
} from 'lucide-react'

const COMMON_EMOJIS = ['🛒', '🎬', '🍻', '💡', '🚗', '🍽️', '🏠', '📚', '💼', '💻', '🎓', '🏥', '✈️', '🎮', '👗', '🎁', '⚡', '☕']

const AddCategory = ({
  categories = [],
  transactions = [],
  profile,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  pageNav
}) => {
  // Tab switch between expenditure and income categories
  const [activeTab, setActiveTab] = useState('expenditure') // 'expenditure' or 'income'
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    type: 'expenditure',
    symbol: '🏷️',
    color: '#3b82f6',
    defaultBudget: '',
  })

  const filteredCategories = categories.filter(c => c.type === activeTab)

  // Handle Add Category
  const handleCreate = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) return

    const newCat = {
      id: `cat-${Date.now()}`,
      name: formData.name.trim(),
      type: formData.type,
      symbol: formData.symbol || '🏷️',
      color: formData.color || '#3b82f6',
      defaultBudget: Number(formData.defaultBudget) || 0,
    }

    onAddCategory(newCat)
    setShowAddModal(false)
    setFormData({
      name: '',
      type: activeTab,
      symbol: '🏷️',
      color: '#3b82f6',
      defaultBudget: '',
    })
  }

  // Handle Edit Category
  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editingCategory) return

    onUpdateCategory({
      ...editingCategory,
      name: editingCategory.name.trim(),
      defaultBudget: Number(editingCategory.defaultBudget) || 0,
    })
    setEditingCategory(null)
  }

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="categories" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Category Management</h1>
            <p className="hydra-page-subtitle">
              Income and expenditure categories for tracking and budgets
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="hydra-btn hydra-btn-primary"
              onClick={() => {
                setFormData({ ...formData, type: activeTab })
                setShowAddModal(true)
              }}
            >
              <PlusCircle size={16} />
              <span>Add Category</span>
            </button>
          </div>
        </div>

        {/* Tab switch between Expenditure and Income */}
        <div className="category-tabs-bar">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'expenditure' ? 'active expense' : ''}`}
            onClick={() => setActiveTab('expenditure')}
          >
            <ArrowDownLeft size={16} />
            <span>Expenditure Categories ({categories.filter(c => c.type === 'expenditure').length})</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'income' ? 'active income' : ''}`}
            onClick={() => setActiveTab('income')}
          >
            <ArrowUpRight size={16} />
            <span>Income Categories ({categories.filter(c => c.type === 'income').length})</span>
          </button>
        </div>

        {/* Categories Grid */}
        <div className="categories-grid">
          {filteredCategories.map((cat) => {
            const usageCount = transactions.filter(t => t.categoryId === cat.id).length
            return (
              <div
                key={cat.id}
                className="category-card"
                style={{ borderLeft: `4px solid ${cat.color || '#3b82f6'}` }}
              >
                <div className="cat-card-header">
                  <span className="cat-emoji-badge">{cat.symbol}</span>
                  <div className="cat-card-titles">
                    <h3 className="cat-name">{cat.name}</h3>
                    <span className="cat-usage-text">{usageCount} transactions</span>
                  </div>
                  <div className="cat-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="Edit Category"
                      onClick={() => setEditingCategory(cat)}
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      title="Delete Category"
                      onClick={() => {
                        if (window.confirm(`Delete category "${cat.name}"?`)) {
                          onDeleteCategory(cat.id)
                        }
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {cat.type === 'expenditure' && (
                  <div className="cat-budget-meta">
                    <span className="budget-tag-label">Default Budget Target:</span>
                    <span className="budget-tag-val">
                      {cat.defaultBudget > 0 ? `R${Number(cat.defaultBudget).toLocaleString('en-ZA')}` : 'Not set'}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* CREATE CATEGORY MODAL */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Add New Category</h3>
                <button type="button" className="close-btn" onClick={() => setShowAddModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="modal-form">
                <div className="form-group">
                  <label>Category Type</label>
                  <div className="type-toggle-group">
                    <button
                      type="button"
                      className={`toggle-btn ${formData.type === 'expenditure' ? 'active expense' : ''}`}
                      onClick={() => setFormData({ ...formData, type: 'expenditure' })}
                    >
                      <ArrowDownLeft size={15} /> Expenditure
                    </button>
                    <button
                      type="button"
                      className={`toggle-btn ${formData.type === 'income' ? 'active income' : ''}`}
                      onClick={() => setFormData({ ...formData, type: 'income' })}
                    >
                      <ArrowUpRight size={15} /> Income
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label>Category Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Healthcare, Gym, Freelance Projects"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Choose Icon / Emoji</label>
                  <div className="emoji-picker-row">
                    {COMMON_EMOJIS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        className={`emoji-btn ${formData.symbol === emoji ? 'selected' : ''}`}
                        onClick={() => setFormData({ ...formData, symbol: emoji })}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                {formData.type === 'expenditure' && (
                  <div className="form-group">
                    <label>Suggested Monthly Budget (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="e.g. 1500.00"
                      value={formData.defaultBudget}
                      onChange={(e) => setFormData({ ...formData, defaultBudget: e.target.value })}
                    />
                  </div>
                )}

                <div className="form-group">
                  <label>Color Accent</label>
                  <div className="color-picker-row">
                    {['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#6366f1'].map((col) => (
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
                    <Check size={16} /> Save Category
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* EDIT CATEGORY MODAL */}
        {editingCategory && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Edit Category</h3>
                <button type="button" className="close-btn" onClick={() => setEditingCategory(null)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="modal-form">
                <div className="form-group">
                  <label>Category Name</label>
                  <input
                    type="text"
                    required
                    value={editingCategory.name}
                    onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Choose Icon / Emoji</label>
                  <div className="emoji-picker-row">
                    {COMMON_EMOJIS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        className={`emoji-btn ${editingCategory.symbol === emoji ? 'selected' : ''}`}
                        onClick={() => setEditingCategory({ ...editingCategory, symbol: emoji })}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                {editingCategory.type === 'expenditure' && (
                  <div className="form-group">
                    <label>Suggested Monthly Budget (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingCategory.defaultBudget || ''}
                      onChange={(e) => setEditingCategory({ ...editingCategory, defaultBudget: e.target.value })}
                    />
                  </div>
                )}

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} /> Update Category
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setEditingCategory(null)}>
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

export default AddCategory