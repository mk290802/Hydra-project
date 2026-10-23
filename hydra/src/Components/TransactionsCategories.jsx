import { useState, useEffect } from 'react'

import Transactions from './Transactions'
import AddCategory from './category'
import { ReceiptText, Tags } from 'lucide-react'

const TransactionsCategories = ({
  initialTab = 'transactions',
  transactions = [],
  accounts = [],
  categories = [],
  profile,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  pageNav
}) => {
  const normalizedInitialTab =
    initialTab === 'categories' || initialTab === 'addCategory' ? 'categories' : 'transactions'

  const [activeTab, setActiveTab] = useState(normalizedInitialTab)

  useEffect(() => {
    setActiveTab(normalizedInitialTab)
  }, [normalizedInitialTab])

  return (
    <div className="hydra-page-container">
      <div className="hydra-content-wrapper">
        {/* Unified Page Header */}
        <div className="page-header-row" style={{ marginBottom: '16px' }}>
          <div>
            <h1 className="hydra-page-title">Manage Transactions</h1>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="category-tabs-bar" style={{ marginBottom: '24px' }}>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            <ReceiptText size={16} />
            <span>Transactions ({transactions.length})</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            <Tags size={16} />
            <span>Categories ({categories.length})</span>
          </button>
        </div>

        {/* Embedded Sub-Component */}
        {activeTab === 'transactions' ? (
          <Transactions
            embedded={true}
            transactions={transactions}
            accounts={accounts}
            categories={categories}
            profile={profile}
            onAddTransaction={onAddTransaction}
            onUpdateTransaction={onUpdateTransaction}
            onDeleteTransaction={onDeleteTransaction}
            pageNav={pageNav}
          />
      
        ) : (
          <AddCategory
            embedded={true}
            categories={categories}
            profile={profile}
            onAddCategory={onAddCategory}
            onUpdateCategory={onUpdateCategory}
            onDeleteCategory={onDeleteCategory}
            pageNav={pageNav}
          />
        )}
      </div>
    </div>
  )
}

export default TransactionsCategories
