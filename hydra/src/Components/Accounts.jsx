import { useState } from 'react'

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
    type: '',
    balance: '',
  })

 const displayedAccounts = accounts

  const totalBalance = accounts.reduce((sum, account) => sum + Number(account.balance), 0)

  // Handle adding a new bank account or cash 
  
  // Handle adding a new account
  const handleCreateAccount = (e) => {
    e.preventDefault()
    if (!formData.type || formData.balance === '') return

    const newAcc = {
      id: `acc-${Date.now()}`,
      type: formData.type,
      name: formData.type,
      balance: Number(formData.balance),
      opening_balance: Number(formData.balance),
      color: DEFAULT_ACCOUNT_COLOR,
    }

    onAddAccount(newAcc)

    setShowAddModal(false)
    setFormData({
      type: '',
      balance: '',
    })
  }

  
  // Handle updating an individual account
  const handleUpdateAccount = (e) => {
    e.preventDefault()
    if (!editingAccount) return

    onUpdateAccount({
      ...editingAccount,
      opening_balance: Number(editingAccount.opening_balance),
    })

    setEditingAccount(null)
  }


  return (
    <div className="hydra-page-container">
  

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

        {/* Total Account Balance */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Total Across All Accounts</span>
            <span className="stat-value positive">
              R{totalBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* List of Bank Accounts and Cash */}
       
<div className="accounts-grid">
  {displayedAccounts.map((account) => {
    const Icon = accountTypeIcons[account.type] || Wallet

    const transactionCount = transactions.filter(
      (t) => String(t.accountId ?? t.account_id) === String(account.id)
    ).length

    return (
      <div
        key={account.id}
        className="account-card"
        style={{ borderTop: `4px solid ${DEFAULT_ACCOUNT_COLOR}` }}
      >
        <div className="acc-card-header">
          <div
            className="acc-badge-icon"
            style={{
              background: `${DEFAULT_ACCOUNT_COLOR}25`,
              color: DEFAULT_ACCOUNT_COLOR,
            }}
          >
            <Icon size={20} />
          </div>

          <div className="acc-card-titles">
            <h3 className="acc-name">{account.name || account.type}</h3>
          </div>

          <div className="acc-actions">
            <button
              type="button"
              className="icon-btn"
              title="Edit account"
              onClick={() =>
                setEditingAccount({
                  ...account,
                  opening_balance: String(account.opening_balance ?? 0),
                })
              }
            >
              <Edit2 size={15} />
            </button>

            <button
              type="button"
              className="icon-btn danger"
              title="Delete account"
              onClick={() => {
                if (
                  window.confirm(
                    `Are you sure you want to delete this ${account.type} account?`
                  )
                ) {
                  onDeleteAccount(account.id)
                }
              }}
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        <div className="acc-balance-section">
          <span className="balance-label">Current Balance</span>
          <div className="balance-amount positive">
            R{Number(account.balance || 0).toLocaleString('en-ZA', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>
        </div>

        <div className="acc-footer-info">
          <span className="badge-tag">{account.type}</span>
          <span className="tx-count">
            {transactionCount} tracked transactions
          </span>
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
               <h3>Edit {editingAccount.name || editingAccount.type} Account</h3>
                <button type="button" className="close-btn" onClick={() => setEditingAccount(null)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdateAccount} className="modal-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Balance (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={editingAccount.opening_balance}
onChange={(e) =>
  setEditingAccount({
    ...editingAccount,
    opening_balance: e.target.value,
  })
}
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
