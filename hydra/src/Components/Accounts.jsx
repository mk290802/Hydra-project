import { useState } from 'react'
import Navbar from './navbar'
import {
  Wallet,
  PlusCircle,
  ArrowRightLeft,
  Building,
  PiggyBank,
  Banknote,
  Edit2,
  Trash2,
  Check,
  X,
  TrendingUp
} from 'lucide-react'

// Match icon to bank account or physical cash
const accountTypeIcons = {
  Current: Building,
  Savings: PiggyBank,
  Cash: Banknote,
  Investment: TrendingUp,
}

const Accounts = ({
  accounts = [],
  transactions = [],
  profile,
  onAddAccount,
  onUpdateAccount,
  onDeleteAccount,
  onTransferFunds,
  pageNav
}) => {
  // Modal visibility states
  const [showAddModal, setShowAddModal] = useState(false)
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [editingAccount, setEditingAccount] = useState(null)

  // Form state for adding a new bank account or cash entry
  const [formData, setFormData] = useState({
    name: '',
    type: 'Current',
    institution: '',
    balance: '',
    color: '#3b82f6',
  })

  // Form state for recording an inter-account transfer
  const [transferData, setTransferData] = useState({
    fromAccountId: accounts[0]?.id || '',
    toAccountId: accounts[1]?.id || '',
    amount: '',
    description: 'Moved funds between accounts',
    date: new Date().toISOString().split('T')[0],
  })

  // Calculate total balance across all accounts
  const totalBalance = accounts.reduce((sum, a) => sum + Number(a.balance), 0)

  // Calculate bank accounts total
  const totalBankFunds = accounts
    .filter(a => a.type === 'Current' || a.type === 'Savings' || a.type === 'Investment')
    .reduce((sum, a) => sum + Number(a.balance), 0)

  // Calculate physical cash total
  const totalCashFunds = accounts
    .filter(a => a.type === 'Cash')
    .reduce((sum, a) => sum + Number(a.balance), 0)

  // Handle adding a new bank account or cash fund
  const handleCreateAccount = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || formData.balance === '') return

    const newAcc = {
      id: `acc-${Date.now()}`,
      name: formData.name.trim(),
      type: formData.type,
      institution: formData.institution.trim() || (formData.type === 'Cash' ? 'Cash in Hand' : 'Bank Account'),
      balance: Number(formData.balance),
      color: formData.color,
    }

    onAddAccount(newAcc)
    setShowAddModal(false)
    setFormData({
      name: '',
      type: 'Current',
      institution: '',
      balance: '',
      color: '#3b82f6',
    })
  }

  // Handle updating an existing account
  const handleUpdateAccount = (e) => {
    e.preventDefault()
    if (!editingAccount) return

    onUpdateAccount({
      ...editingAccount,
      name: editingAccount.name.trim(),
      institution: editingAccount.institution?.trim() || (editingAccount.type === 'Cash' ? 'Cash in Hand' : 'Bank Account'),
      balance: Number(editingAccount.balance),
    })
    setEditingAccount(null)
  }

  // Handle recording a transfer between accounts
  const handleTransfer = (e) => {
    e.preventDefault()
    const amount = Number(transferData.amount)
    if (!amount || amount <= 0) {
      alert('Please enter a valid transfer amount greater than R0')
      return
    }
    if (transferData.fromAccountId === transferData.toAccountId) {
      alert('Please choose two different accounts to record a transfer.')
      return
    }

    onTransferFunds(transferData)
    setShowTransferModal(false)
    setTransferData({
      fromAccountId: accounts[0]?.id || '',
      toAccountId: accounts[1]?.id || '',
      amount: '',
      description: 'Moved funds between accounts',
      date: new Date().toISOString().split('T')[0],
    })
  }

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="accounts" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Bank Accounts & Cash</h1>
            <p className="hydra-page-subtitle">
              Track balances across bank accounts and physical cash
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="hydra-btn hydra-btn-outline"
              onClick={() => setShowTransferModal(true)}
              disabled={accounts.length < 2}
            >
              <ArrowRightLeft size={16} />
              <span>Record Transfer</span>
            </button>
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

        {/* Financial Summary Cards for Bank and Cash Balances */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Total Net Funds</span>
            <span className="stat-value positive">
              R{totalBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Combined bank accounts and physical cash</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total in Bank Accounts</span>
            <span className="stat-value highlight">
              R{totalBankFunds.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="stat-note">{accounts.filter(a => a.type !== 'Cash').length} active bank accounts</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Physical Cash on Hand</span>
            <span className="stat-value">
              R{totalCashFunds.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="stat-note">Physical notes and wallet funds</span>
          </div>
        </div>

        {/* List of Bank Accounts and Cash */}
        <div className="accounts-grid">
          {accounts.map((acc) => {
            const Icon = accountTypeIcons[acc.type] || Wallet
            const accTransactions = transactions.filter(t => t.accountId === acc.id)

            return (
              <div
                key={acc.id}
                className="account-card"
                style={{ borderTop: `4px solid ${acc.color || '#3b82f6'}` }}
              >
                <div className="acc-card-header">
                  <div className="acc-badge-icon" style={{ background: `${acc.color || '#3b82f6'}25`, color: acc.color || '#3b82f6' }}>
                    <Icon size={20} />
                  </div>
                  <div className="acc-card-titles">
                    <h3 className="acc-name">{acc.name}</h3>
                    <span className="acc-sub">{acc.institution || acc.type}</span>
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
                  <span className="badge-tag">{acc.type}</span>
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
                    placeholder="e.g. Standard Bank Cheque, Capitec Savings, Physical Wallet"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Account Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="Current">Current / Cheque Account</option>
                      <option value="Savings">Savings Account</option>
                      <option value="Cash">Physical Cash</option>
                      <option value="Investment">Fixed Deposit / Investment</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Bank or Institution</label>
                    <input
                      type="text"
                      placeholder="e.g. Standard Bank, Capitec, Cash"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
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
                    <label>Bank or Institution</label>
                    <input
                      type="text"
                      value={editingAccount.institution}
                      onChange={(e) => setEditingAccount({ ...editingAccount, institution: e.target.value })}
                    />
                  </div>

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

        {/* Modal to Record an Inter-Account Transfer */}
        {showTransferModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>Record Transfer Between Accounts</h3>
                <button type="button" className="close-btn" onClick={() => setShowTransferModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleTransfer} className="modal-form">
                <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 8px 0' }}>
                  Log when you move money from one account to another in real life so your Hydra balances stay aligned.
                </p>

                <div className="form-row">
                  <div className="form-group">
                    <label>From Account (Source)</label>
                    <select
                      value={transferData.fromAccountId}
                      onChange={(e) => setTransferData({ ...transferData, fromAccountId: e.target.value })}
                    >
                      {accounts.map(a => (
                        <option key={a.id} value={a.id}>
                          {a.name} (R{Number(a.balance).toFixed(2)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>To Account (Destination)</label>
                    <select
                      value={transferData.toAccountId}
                      onChange={(e) => setTransferData({ ...transferData, toAccountId: e.target.value })}
                    >
                      {accounts.map(a => (
                        <option key={a.id} value={a.id} disabled={a.id === transferData.fromAccountId}>
                          {a.name} (R{Number(a.balance).toFixed(2)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Amount Transferred (R) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      min="1"
                      placeholder="e.g. 1000.00"
                      value={transferData.amount}
                      onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      required
                      value={transferData.date}
                      onChange={(e) => setTransferData({ ...transferData, date: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Note / Description</label>
                  <input
                    type="text"
                    value={transferData.description}
                    onChange={(e) => setTransferData({ ...transferData, description: e.target.value })}
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <ArrowRightLeft size={16} /> Record Transfer
                  </button>
                  <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setShowTransferModal(false)}>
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
