import { useState } from 'react'
import {
  PlusCircle,
  Edit2,
  Trash2,
  Check,
  X,
  FileText
} from 'lucide-react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const Transactions = ({
  embedded = false,
  transactions = [],
  accounts = [],
  categories = [],
  profile,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  pageNav
}) => {
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingTx, setEditingTx] = useState(null)

  const defaultFormState = () => ({
    type: 'expenditure',
    date: new Date().toISOString().split('T')[0],
    amount: '',
    accountId: accounts[0]?.id || '',
    categoryId: categories.find(c => c.type === 'expenditure')?.id || categories[0]?.id || '',
    description: '',
  })

  const [formData, setFormData] = useState(defaultFormState())

  // create a new transaction (expense or income)
  const handleCreate = (e) => {
    e.preventDefault()
    if (!formData.amount || !formData.description.trim()) return

    const isIncome = formData.type === 'income'
    const selectedAcc = accounts.find(a => String(a.id) === String(formData.accountId)) || accounts[0]
    const selectedCat = isIncome
      ? null
      : (categories.find(c => String(c.id) === String(formData.categoryId)) || categories[0])

    const newTx = {
      id: `tx-${Date.now()}`,
      type: isIncome ? 'income' : 'expenditure',
      date: formData.date,
      amount: Number(formData.amount),
      accountId: selectedAcc?.id || '',
      accountName: selectedAcc ? (selectedAcc.name || selectedAcc.type) : 'Unassigned',
      categoryId: isIncome ? '' : (selectedCat?.id || ''),
      categoryName: isIncome ? 'Income' : (selectedCat?.name || 'Unassigned'),
      description: formData.description.trim(),
    }

    onAddTransaction(newTx)
    setShowAddModal(false)
    setFormData(defaultFormState())
  }

  // update transaction
  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editingTx) return

    const isIncome = editingTx.type === 'income'
    const selectedAcc = accounts.find(a => String(a.id) === String(editingTx.accountId)) || accounts[0]
    const selectedCat = isIncome
      ? null
      : (categories.find(c => String(c.id) === String(editingTx.categoryId)) || categories[0])

    onUpdateTransaction({
      ...editingTx,
      type: isIncome ? 'income' : 'expenditure',
      accountId: selectedAcc?.id || editingTx.accountId || '',
      accountName: selectedAcc ? (selectedAcc.name || selectedAcc.type) : (editingTx.accountName || 'Unassigned'),
      categoryId: isIncome ? '' : (selectedCat?.id || editingTx.categoryId || ''),
      categoryName: isIncome ? 'Income' : (selectedCat?.name || editingTx.categoryName || 'Unassigned'),
      amount: Number(editingTx.amount),
    })
    setEditingTx(null)
  }

  // export helper
  const buildExportRows = () => {
    const headers = ['Date', 'Type', 'Amount (R)', 'Account', 'Category', 'Description']
    const rows = transactions.map(t => [
      t.date || '',
      t.type === 'income' ? 'Income' : 'Expense',
      typeof t.amount === 'number' ? t.amount : Number(t.amount) || 0,
      t.accountName || '',
      t.type === 'income' ? '—' : (t.categoryName || ''),
      t.description || ''
    ])
    return { headers, rows }
  }

  const handleExportPDF = () => {
    if (!transactions.length) return

    const { headers, rows } = buildExportRows()
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' })

    doc.setFontSize(16)
    doc.text('Hydra Transactions Ledger', 40, 40)
    doc.setFontSize(10)
    doc.setTextColor(120)
    doc.text(`Exported ${new Date().toLocaleDateString()}`, 40, 58)

    autoTable(doc, {
      head: [headers],
      body: rows.map(r => r.map(cell => String(cell))),
      startY: 72,
      styles: { fontSize: 8, cellPadding: 4, overflow: 'linebreak' },
      headStyles: { fillColor: [41, 98, 255], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [245, 247, 250] },
      columnStyles: {
        2: { halign: 'right' },
        5: { cellWidth: 180 }
      },
      margin: { left: 40, right: 40 }
    })

    doc.save(`hydra_transactions_${new Date().toISOString().slice(0, 10)}.pdf`)
  }

  const innerContent = (
    <div className="transactions-pane">
      <div className="page-header-row" style={embedded ? { marginTop: '0' } : {}}>
        <div>
          {!embedded && <h1 className="hydra-page-title">Transactions</h1>}
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="hydra-btn hydra-btn-outline"
            onClick={handleExportPDF}
            disabled={transactions.length === 0}
          >
            <FileText size={16} />
            <span>Export PDF</span>
          </button>
          <button
            type="button"
            className="hydra-btn hydra-btn-primary"
            onClick={() => {
              setFormData(defaultFormState())
              setShowAddModal(true)
            }}
          >
            <PlusCircle size={16} />
            <span>Add Transaction</span>
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="hydra-table-container">
        <table className="hydra-data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Account</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-table-cell">
                  No transactions recorded yet.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => {
                const isIncome = tx.type === 'income'
                return (
                  <tr key={tx.id}>
                    <td className="mono text-muted">{tx.date}</td>
                    <td className="font-semibold">{tx.description}</td>
                    <td>
                      <span className="category-pill">
                        {isIncome
                          ? 'Income'
                          : (tx.categoryName && tx.categoryName !== 'Unassigned'
                              ? tx.categoryName
                              : 'Please add a category')}
                      </span>
                    </td>
                    <td className="text-muted">{tx.accountName}</td>
                    <td style={{ textAlign: 'right' }} className="font-semibold">
                      <span className={`tx-amount ${isIncome ? 'income' : 'expense'}`}>
                        {isIncome ? '+R' : '-R'}
                        {Number(tx.amount).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          title="Edit Transaction"
                          onClick={() => setEditingTx({ ...tx })}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn danger"
                          title="Delete Transaction"
                          onClick={() => onDeleteTransaction(tx.id)}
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
        </table>
      </div>

      {/* ADD TRANSACTION MODAL */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Record New Transaction</h3>
              <button type="button" className="close-btn" onClick={() => setShowAddModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="modal-form">
              <div className="form-group">
                <label>Transaction Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="expenditure">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <div className="form-group">
                <label>Amount (R) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  min="0.01"
                  placeholder="e.g. 250.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <input
                  type="text"
                  required
                  placeholder={formData.type === 'income' ? 'e.g. Monthly Allowance or Salary' : 'e.g. Groceries at Woolworths'}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className={formData.type === 'income' ? '' : 'form-row'}>
                <div className="form-group">
                  <label>Account *</label>
                  <select
                    value={formData.accountId || accounts[0]?.id || ''}
                    onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
                  >
                    {accounts.length === 0 ? (
                      <option value="">No accounts available (add in Accounts)</option>
                    ) : (
                      accounts.map(acc => (
                        <option key={acc.id} value={acc.id}>
                          {acc.name || acc.type} (R{Number(acc.balance || 0).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })})
                        </option>
                      ))
                    )}
                  </select>
                </div>

                {/* only show category selector for expenses since income has no category */}
                {formData.type !== 'income' && (
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      value={formData.categoryId || categories.find(c => c.type === 'expenditure')?.id || ''}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    >
                      {categories.filter(c => c.type === 'expenditure').length === 0 ? (
                        <option value="">No categories available (add in Categories)</option>
                      ) : (
                        categories
                          .filter(c => c.type === 'expenditure')
                          .map(c => (
                            <option key={c.id} value={c.id}>{c.symbol} {c.name}</option>
                          ))
                      )}
                    </select>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="hydra-btn hydra-btn-primary">
                  <Check size={16} /> Save Transaction
                </button>
                <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT TRANSACTION MODAL */}
      {editingTx && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit Transaction</h3>
              <button type="button" className="close-btn" onClick={() => setEditingTx(null)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="modal-form">
              <div className="form-group">
                <label>Transaction Type</label>
                <select
                  value={editingTx.type === 'income' ? 'income' : 'expenditure'}
                  onChange={(e) => setEditingTx({ ...editingTx, type: e.target.value })}
                >
                  <option value="expenditure">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <div className="form-group">
                <label>Amount (R)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={editingTx.amount}
                  onChange={(e) => setEditingTx({ ...editingTx, amount: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  required
                  value={editingTx.date}
                  onChange={(e) => setEditingTx({ ...editingTx, date: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  required
                  value={editingTx.description}
                  onChange={(e) => setEditingTx({ ...editingTx, description: e.target.value })}
                />
              </div>

              <div className={editingTx.type === 'income' ? '' : 'form-row'}>
                <div className="form-group">
                  <label>Account</label>
                  <select
                    value={editingTx.accountId || accounts[0]?.id || ''}
                    onChange={(e) => setEditingTx({ ...editingTx, accountId: e.target.value })}
                  >
                    {accounts.map(acc => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name || acc.type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* hide category when editing an income transaction */}
                {editingTx.type !== 'income' && (
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      value={editingTx.categoryId || categories[0]?.id || ''}
                      onChange={(e) => setEditingTx({ ...editingTx, categoryId: e.target.value })}
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.symbol} {c.name}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button type="submit" className="hydra-btn hydra-btn-primary">
                  <Check size={16} /> Update Transaction
                </button>
                <button type="button" className="hydra-btn hydra-btn-secondary" onClick={() => setEditingTx(null)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )

  if (embedded) {
    return innerContent
  }

  return (
    <div className="hydra-page-container">
      <div className="hydra-content-wrapper">
        {innerContent}
      </div>
    </div>
  )
}

export default Transactions
