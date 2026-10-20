import { useState } from 'react'
import Navbar from './navbar'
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

  // Track previous initialTab prop to update activeTab during render without cascading effects
  const [prevInitialTab, setPrevInitialTab] = useState(initialTab)
  const [activeTab, setActiveTab] = useState(normalizedInitialTab)

  if (initialTab !== prevInitialTab) {
    setPrevInitialTab(initialTab)
    setActiveTab(normalizedInitialTab)
  }

  return (
    <div className="hydra-page-container">
      {/* Navbar receives currentNav matching the active tab so highlight follows correctly */}
      <Navbar
        pageNav={pageNav}
        currentNav={activeTab === 'categories' ? 'categories' : 'transactions'}
        profile={profile}
      />

      <div className="hydra-content-wrapper">
        {/* Unified Page Header */}
        <div className="page-header-row" style={{ marginBottom: '16px' }}>
          <div>
            <h1 className="hydra-page-title">Transactions & Categories</h1>
            <p style={{ color: '#94a3b8', fontSize: '14px', margin: '4px 0 0' }}>
              Manage your spending ledger, export transaction records, and customize budget categories.
            </p>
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
            transactions={transactions}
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
