import { useState } from 'react'
import Navbar from './navbar'
import {
  Wallet,
  PlusCircle,
  Building,
  PiggyBank,
  Banknote,
  Edit2,
  Trash2,
  Check,
  X
} from 'lucide-react'

const DEFAULT_ACCOUNT_COLOR = '#3b82f6'

const getAccountGroup = (type) => {
  if (type === 'Cash' || type === 'Savings') return type
  return 'Bank'
}

const accountTypeIcons = {
  Bank: Building,
  Savings: PiggyBank,
  Cash: Banknote,
}

const Accounts = ({
  accounts = [],
  transactions = [],
  profile,
  onAddAccount,
  onUpdateAccount,
  onDeleteAccount,
  pageNav
}) => {
  // Modal visibility states
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingAccount, setEditingAccount] = useState(null)

  // Form state for adding a new bank account or cash entry
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    balance: '',
  })

  const totalsByType = accounts.reduce((totals, account) => {
    const group = getAccountGroup(account.type)
    totals[group] += Number(account.balance)
    return totals
  }, { Bank: 0, Cash: 0, Savings: 0 })
  const totalBalance = accounts.reduce((sum, account) => sum + Number(account.balance), 0)

  // Handle adding a new bank account or cash fund
  const handleCreateAccount = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.type || formData.balance === '') return

    const newAcc = {
      id: `acc-${Date.now()}`,
      name: formData.name.trim(),
      type: formData.type,
      balance: Number(formData.balance),
      color: DEFAULT_ACCOUNT_COLOR,
    }

    onAddAccount(newAcc)
    setShowAddModal(false)
    setFormData({
      name: '',
      type: '',
      balance: '',
    })
  }

  // Handle updating an existing account
  const handleUpdateAccount = (e) => {
    e.preventDefault()
    if (!editingAccount) return

    onUpdateAccount({
      ...editingAccount,
      name: editingAccount.name.trim(),
      balance: Number(editingAccount.balance),
    })
    setEditingAccount(null)
  }

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="accounts" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Accounts</h1>
           
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="hydra-btn hydra-btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              <PlusCircle size={16} />
              <span>Add Account</span>
            </button>
          </div>
        </div>

        {/* Financial Summary Cards */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Total Across All Accounts</span>
            <span className="stat-value positive">
              R{totalBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Bank Accounts</span>
            <span className="stat-value highlight">
              R{totalsByType.Bank.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Cash</span>
            <span className="stat-value highlight">
              R{totalsByType.Cash.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Savings</span>
            <span className="stat-value highlight">
              R{totalsByType.Savings.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* List of Bank Accounts and Cash */}
        <div className="accounts-grid">
          {accounts.map((acc) => {
            const accountGroup = getAccountGroup(acc.type)
            const Icon = accountTypeIcons[accountGroup] || Wallet
            const accTransactions = transactions.filter(t => t.accountId === acc.id)

            return (
              <div
                key={acc.id}
                className="account-card"
                style={{ borderTop: `4px solid ${DEFAULT_ACCOUNT_COLOR}` }}
              >
                <div className="acc-card-header">
                  <div className="acc-badge-icon" style={{ background: `${DEFAULT_ACCOUNT_COLOR}25`, color: DEFAULT_ACCOUNT_COLOR }}>
                    <Icon size={20} />
                  </div>
                  <div className="acc-card-titles">
                    <h3 className="acc-name">{acc.name}</h3>
                  </div>
                  <div className="acc-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setEditingAccount(acc)}
                      title="Edit Account"
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete "${acc.name}"?`)) {
                          onDeleteAccount(acc.id)
                        }
                      }}
                      title="Delete Account"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="acc-balance-section">
                  <span className="balance-label">Current Balance</span>
                  <div className="balance-amount positive">
                    R{Number(acc.balance).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>

                <div className="acc-footer-info">
                  <span className="badge-tag">{accountGroup}</span>
                  <span className="tx-count">{accTransactions.length} tracked transactions</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Modal to Add an Account */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Add Bank Account or Cash</h3>
                <button type="button" className="close-btn" onClick={() => setShowAddModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateAccount} className="modal-form">
                <div className="form-group">
                  <label>Account Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cheque Account, Savings, Physical Wallet"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Account Type *</label>
                    <select
                      required
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="" disabled>Select Bank, Cash, or Savings</option>
                      <option value="Bank">Bank</option>
                      <option value="Cash">Cash</option>
                      <option value="Savings">Savings</option>
                    </select>
                  </div>

                </div>

                <div className="form-group">
                  <label>Current Balance (R) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="e.g. 5000.00"
                    value={formData.balance}
                    onChange={(e) => setFormData({ ...formData, balance: e.target.value })}
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} /> Save Account
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal to Edit an Account */}
        {editingAccount && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Edit Account: {editingAccount.name}</h3>
                <button type="button" className="close-btn" onClick={() => setEditingAccount(null)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdateAccount} className="modal-form">
                <div className="form-group">
                  <label>Account Name</label>
                  <input
                    type="text"
                    required
                    value={editingAccount.name}
                    onChange={(e) => setEditingAccount({ ...editingAccount, name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Balance (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={editingAccount.balance}
                      onChange={(e) => setEditingAccount({ ...editingAccount, balance: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Check size={16} /> Update Account
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setEditingAccount(null)}>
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

export default Accounts
