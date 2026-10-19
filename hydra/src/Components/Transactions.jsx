import { useState } from 'react'
import Navbar from './navbar'
import {
  PlusCircle,
  Download,
  Search,
  Edit2,
  Trash2,
  Check,
  X,
  ArrowUpRight,
  ArrowDownLeft,
  FileText
} from 'lucide-react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const Transactions = ({
  transactions = [],
  accounts = [],
  categories = [],
  profile,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  pageNav
}) => {
  // Modal states for adding a new transaction and editing an existing one
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingTx, setEditingTx] = useState(null)

  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')
  const [accountFilter, setAccountFilter] = useState('ALL')
  const [categoryFilter, setCategoryFilter] = useState('ALL')

  // New Transaction Form State
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    type: 'expenditure',
    accountId: accounts[0]?.id || '',
    categoryId: categories.find(c => c.type === 'expenditure')?.id || categories[0]?.id || '',
    description: '',
    tagsString: '',
  })

  // Filtered list
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.categoryName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.accountName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesType = typeFilter === 'ALL' || tx.type === typeFilter
    const matchesAccount = accountFilter === 'ALL' || tx.accountId === accountFilter
    const matchesCategory = categoryFilter === 'ALL' || tx.categoryId === categoryFilter

    return matchesSearch && matchesType && matchesAccount && matchesCategory
  })

  // Calculations for filtered
  const totalFilteredIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const totalFilteredExpense = filteredTransactions
    .filter(t => t.type === 'expenditure')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  // Handle Create Transaction
  const handleCreate = (e) => {
    e.preventDefault()
    if (!formData.amount || !formData.description.trim()) return

    const selectedAcc = accounts.find(a => a.id === formData.accountId) || accounts[0]
    const selectedCat = categories.find(c => c.id === formData.categoryId) || categories[0]
    const tags = formData.tagsString
      ? formData.tagsString.split(',').map(s => s.trim().replace(/^#/, '')).filter(Boolean)
      : []

    const newTx = {
      id: `tx-${Date.now()}`,
      date: formData.date,
      amount: Number(formData.amount),
      type: formData.type,
      accountId: selectedAcc.id,
      accountName: selectedAcc.name,
      categoryId: selectedCat.id,
      categoryName: selectedCat.name,
      description: formData.description.trim(),
      tags,
    }

    onAddTransaction(newTx)
    setShowAddModal(false)
    setFormData({
      date: new Date().toISOString().split('T')[0],
      amount: '',
      type: 'expenditure',
      accountId: accounts[0]?.id || '',
      categoryId: categories.find(c => c.type === 'expenditure')?.id || categories[0]?.id || '',
      description: '',
      tagsString: '',
    })
  }

  // Handle Edit Transaction
  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editingTx) return

    const selectedAcc = accounts.find(a => a.id === editingTx.accountId) || accounts[0]
    const selectedCat = categories.find(c => c.id === editingTx.categoryId) || categories[0]
    const tags = typeof editingTx.tagsString === 'string'
      ? editingTx.tagsString.split(',').map(s => s.trim().replace(/^#/, '')).filter(Boolean)
      : editingTx.tags || []

    onUpdateTransaction({
      ...editingTx,
      accountName: selectedAcc.name,
      categoryName: selectedCat.name,
      amount: Number(editingTx.amount),
      tags,
    })
    setEditingTx(null)
  }

  // Export transactions 
 
  const buildExportRows = () => {
    const headers = ['Date', 'Type', 'Amount (R)', 'Account', 'Category', 'Description', 'Tags']
    const rows = (filteredTransactions || []).map(t => [
      t.date || '',
      t.type || '',
      typeof t.amount === 'number' ? t.amount : Number(t.amount) || 0,
      t.accountName || '',
      t.categoryName || '',
      t.description || '',
      Array.isArray(t.tags) ? t.tags.join('; ') : ''
    ])
    return { headers, rows }
  }

  // Export to Excel (.xlsx)
  const handleExportExcel = () => {
    if (!filteredTransactions.length) return

    const { headers, rows } = buildExportRows()

    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows])
    worksheet['!cols'] = [
      { wch: 12 }, // Date
      { wch: 12 }, // Type
      { wch: 14 }, // Amount
      { wch: 20 }, // Account
      { wch: 20 }, // Category
      { wch: 40 }, // Description
      { wch: 24 }  // Tags
    ]

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions')

    XLSX.writeFile(
      workbook,
      `hydra_transactions_${new Date().toISOString().slice(0, 10)}.xlsx`
    )
  }

  // Export to PDF
  const handleExportPDF = () => {
    if (!filteredTransactions.length) return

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
        2: { halign: 'right' },  // Amount
        5: { cellWidth: 180 }    // Description
      },
      margin: { left: 40, right: 40 }
    })

    doc.save(`hydra_transactions_${new Date().toISOString().slice(0, 10)}.pdf`)
  }

  // End of export block

  return (
    <div className="hydra-page-container">
      <Navbar pageNav={pageNav} currentNav="transactions" profile={profile} />

      <div className="hydra-content-wrapper">
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Transactions Ledger</h1>
            <p className="hydra-page-subtitle">
              Income, expenditure, and transfer records
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="hydra-btn hydra-btn-outline"
              onClick={handleExportExcel}
              disabled={filteredTransactions.length === 0}
            >
              <Download size={16} />
              <span>Export Excel</span>
            </button>
            <button
              type="button"
              className="hydra-btn hydra-btn-outline"
              onClick={handleExportPDF}
              disabled={filteredTransactions.length === 0}
            >
              <FileText size={16} />
              <span>Export PDF</span>
            </button>
            <button
              type="button"
              className="hydra-btn hydra-btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              <PlusCircle size={16} />
              <span>Add Transaction</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="filter-panel">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search description, category, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button type="button" className="clear-btn" onClick={() => setSearchTerm('')}>
                <X size={14} />
              </button>
            )}
          </div>

          <div className="filter-controls">
            <div className="filter-group">
              <label>Type:</label>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                <option value="ALL">All Types</option>
                <option value="income">Income (+)</option>
                <option value="expenditure">Expense (-)</option>
                <option value="transfer">Transfer (⇄)</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Account:</label>
              <select value={accountFilter} onChange={(e) => setAccountFilter(e.target.value)}>
                <option value="ALL">All Accounts</option>
                {accounts.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Category:</label>
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="ALL">All Categories</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.symbol} {c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Ledger Summary Cards */}
        <div className="stats-row mini">
          <div className="stat-card">
            <span className="stat-label">Filtered Income</span>
            <span className="stat-value positive">+R{totalFilteredIncome.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Filtered Expenditure</span>
            <span className="stat-value negative">-R{totalFilteredExpense.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Net Movement</span>
            <span className={`stat-value ${(totalFilteredIncome - totalFilteredExpense) >= 0 ? 'positive' : 'negative'}`}>
              R{(totalFilteredIncome - totalFilteredExpense).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </span>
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
                <th>Tags</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-table-cell">
                    No transactions match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => {
                  const isIncome = tx.type === 'income'
                  const isTransfer = tx.type === 'transfer'

                  return (
                    <tr key={tx.id}>
                      <td className="mono text-muted">{tx.date}</td>
                      <td className="font-semibold">{tx.description}</td>
                      <td>
                        <span className="category-pill">
                          {tx.categoryName}
                        </span>
                      </td>
                      <td className="text-muted">{tx.accountName}</td>
                      <td>
                        <div className="tags-flex">
                          {(tx.tags || []).map((tg, idx) => (
                            <span key={idx} className="tag-pill">
                              #{tg}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td style={{ textAlign: 'right' }} className="font-semibold">
                        <span className={`tx-amount ${isIncome ? 'income' : isTransfer ? 'transfer' : 'expense'}`}>
                          {isIncome ? '+R' : isTransfer ? '⇄ R' : '-R'}
                          {Number(tx.amount).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="icon-btn"
                            title="Edit Transaction"
                            onClick={() => setEditingTx({
                              ...tx,
                              tagsString: (tx.tags || []).join(', ')
                            })}
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn danger"
                            title="Delete Transaction"
                            onClick={() => {
                              if (window.confirm(`Delete transaction "${tx.description}"?`)) {
                                onDeleteTransaction(tx.id)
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
                <div className="form-row">
                  <div className="form-group">
                    <label>Transaction Type *</label>
                    <div className="type-toggle-group">
                      <button
                        type="button"
                        className={`toggle-btn ${formData.type === 'expenditure' ? 'active expense' : ''}`}
                        onClick={() => {
                          const cat = categories.find(c => c.type === 'expenditure') || categories[0]
                          setFormData({ ...formData, type: 'expenditure', categoryId: cat.id })
                        }}
                      >
                        <ArrowDownLeft size={15} /> Expense
                      </button>
                      <button
                        type="button"
                        className={`toggle-btn ${formData.type === 'income' ? 'active income' : ''}`}
                        onClick={() => {
                          const cat = categories.find(c => c.type === 'income') || categories[0]
                          setFormData({ ...formData, type: 'income', categoryId: cat.id })
                        }}
                      >
                        <ArrowUpRight size={15} /> Income
                      </button>
                    </div>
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
                </div>

                <div className="form-group">
                  <label>Description *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Woolworths groceries, Netflix, Freelance stipend"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Account *</label>
                    <select
                      value={formData.accountId}
                      onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
                    >
                      {accounts.map(a => (
                        <option key={a.id} value={a.id}>{a.name} (R{Number(a.balance).toFixed(2)})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    >
                      {categories
                        .filter(c => c.type === formData.type)
                        .map(c => (
                          <option key={c.id} value={c.id}>{c.symbol} {c.name}</option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Tags (comma-separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. food, essential, campus"
                      value={formData.tagsString}
                      onChange={(e) => setFormData({ ...formData, tagsString: e.target.value })}
                    />
                  </div>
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
                <div className="form-row">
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

                <div className="form-row">
                  <div className="form-group">
                    <label>Account</label>
                    <select
                      value={editingTx.accountId}
                      onChange={(e) => setEditingTx({ ...editingTx, accountId: e.target.value })}
                    >
                      {accounts.map(a => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Category</label>
                    <select
                      value={editingTx.categoryId}
                      onChange={(e) => setEditingTx({ ...editingTx, categoryId: e.target.value })}
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.symbol} {c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={editingTx.tagsString}
                    onChange={(e) => setEditingTx({ ...editingTx, tagsString: e.target.value })}
                  />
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
    </div>
  )
}

export default Transactions