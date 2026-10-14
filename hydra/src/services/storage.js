const STORAGE_KEYS = {
  ACCOUNTS: 'hydra_accounts',
  CATEGORIES: 'hydra_categories',
  TRANSACTIONS: 'hydra_transactions',
  BUDGETS: 'hydra_budgets',
  GOALS: 'hydra_goals',
  PROFILE: 'hydra_profile',
}

// Default profile info for the user photo ID card
export const initialProfile = {
  name: 'Aiden Klein',
  email: 'xola200345@gmail.com',
  photoUrl: '', // Uses /src/images/profile.png by default
  bio: 'Tracking my monthly budget and personal savings with Hydra.',
  joinedDate: '2026-08-13',
  currency: 'ZAR (R)',
}

// Initial sample accounts representing bank accounts and physical cash (no cards)
export const initialAccounts = [
  {
    id: 'acc-1',
    name: 'Current Cheque Account',
    type: 'Current',
    institution: 'Standard Bank',
    balance: 14250.00,
    color: '#3b82f6',
    isDefault: true,
  },
  {
    id: 'acc-2',
    name: '32-Day Notice Savings',
    type: 'Savings',
    institution: 'Capitec Bank',
    balance: 38500.00,
    color: '#10b981',
    isDefault: false,
  },
  {
    id: 'acc-3',
    name: 'Emergency Fund Account',
    type: 'Savings',
    institution: 'Nedbank',
    balance: 8500.00,
    color: '#f59e0b',
    isDefault: false,
  },
  {
    id: 'acc-4',
    name: 'Physical Cash Wallet',
    type: 'Cash',
    institution: 'Cash in Hand',
    balance: 850.00,
    color: '#8b5cf6',
    isDefault: false,
  },
]

// Categories for grouping expenses and income
export const initialCategories = [
  { id: 'cat-1', name: 'Groceries', type: 'expenditure', symbol: '🛒', color: '#10b981', defaultBudget: 3500 },
  { id: 'cat-2', name: 'Entertainment', type: 'expenditure', symbol: '🎬', color: '#8b5cf6', defaultBudget: 1200 },
  { id: 'cat-3', name: 'Going Out', type: 'expenditure', symbol: '🍻', color: '#f59e0b', defaultBudget: 900 },
  { id: 'cat-4', name: 'Utilities & WiFi', type: 'expenditure', symbol: '💡', color: '#06b6d4', defaultBudget: 1600 },
  { id: 'cat-5', name: 'Travel & Petrol', type: 'expenditure', symbol: '🚗', color: '#ec4899', defaultBudget: 2200 },
  { id: 'cat-6', name: 'Eating Out & Takeaway', type: 'expenditure', symbol: '🍽️', color: '#f97316', defaultBudget: 1800 },
  { id: 'cat-7', name: 'Rent & Housing', type: 'expenditure', symbol: '🏠', color: '#6366f1', defaultBudget: 6500 },
  { id: 'cat-8', name: 'Books & Learning', type: 'expenditure', symbol: '📚', color: '#14b8a6', defaultBudget: 800 },
  { id: 'cat-9', name: 'Salary / Employment', type: 'income', symbol: '💼', color: '#22c55e', defaultBudget: 0 },
  { id: 'cat-10', name: 'Freelance & Side Income', type: 'income', symbol: '💻', color: '#3b82f6', defaultBudget: 0 },
  { id: 'cat-11', name: 'Investments & Returns', type: 'income', symbol: '📈', color: '#a855f7', defaultBudget: 0 },
]

// Monthly budget limits set against spending categories
export const initialBudgets = [
  { id: 'bud-1', categoryId: 'cat-1', categoryName: 'Groceries', monthlyLimit: 3500, period: 'Monthly' },
  { id: 'bud-2', categoryId: 'cat-2', categoryName: 'Entertainment', monthlyLimit: 1200, period: 'Monthly' },
  { id: 'bud-3', categoryId: 'cat-3', categoryName: 'Going Out', monthlyLimit: 900, period: 'Monthly' },
  { id: 'bud-4', categoryId: 'cat-4', categoryName: 'Utilities & WiFi', monthlyLimit: 1600, period: 'Monthly' },
  { id: 'bud-5', categoryId: 'cat-5', categoryName: 'Travel & Petrol', monthlyLimit: 2200, period: 'Monthly' },
  { id: 'bud-6', categoryId: 'cat-6', categoryName: 'Eating Out & Takeaway', monthlyLimit: 1800, period: 'Monthly' },
  { id: 'bud-7', categoryId: 'cat-7', categoryName: 'Rent & Housing', monthlyLimit: 6500, period: 'Monthly' },
  { id: 'bud-8', categoryId: 'cat-8', categoryName: 'Books & Learning', monthlyLimit: 800, period: 'Monthly' },
]

// Seed transaction records representing everyday spending and income
export const initialTransactions = [
  {
    id: 'tx-1',
    date: '2026-10-01',
    amount: 18500.00,
    type: 'income',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-9',
    categoryName: 'Salary / Employment',
    description: 'Monthly Salary Payment',
    tags: ['salary', 'income'],
  },
  {
    id: 'tx-2',
    date: '2026-10-02',
    amount: 6500.00,
    type: 'expenditure',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-7',
    categoryName: 'Rent & Housing',
    description: 'Apartment Monthly Rental',
    tags: ['essential', 'housing'],
  },
  {
    id: 'tx-3',
    date: '2026-10-04',
    amount: 1450.00,
    type: 'expenditure',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-1',
    categoryName: 'Groceries',
    description: 'Checkers & Woolworths Grocery Shopping',
    tags: ['food', 'groceries'],
  },
  {
    id: 'tx-4',
    date: '2026-10-06',
    amount: 899.00,
    type: 'expenditure',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-4',
    categoryName: 'Utilities & WiFi',
    description: 'Fibre Internet Monthly Subscription',
    tags: ['wifi', 'bills'],
  },
  {
    id: 'tx-5',
    date: '2026-10-08',
    amount: 750.00,
    type: 'expenditure',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-5',
    categoryName: 'Travel & Petrol',
    description: 'Petrol Refuel',
    tags: ['fuel', 'transport'],
  },
  {
    id: 'tx-6',
    date: '2026-10-09',
    amount: 450.00,
    type: 'expenditure',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-6',
    categoryName: 'Eating Out & Takeaway',
    description: 'Dinner with friends',
    tags: ['food', 'social'],
  },
  {
    id: 'tx-7',
    date: '2026-10-10',
    amount: 220.00,
    type: 'expenditure',
    accountId: 'acc-4',
    accountName: 'Physical Cash Wallet',
    categoryId: 'cat-3',
    categoryName: 'Going Out',
    description: 'Coffee and snacks',
    tags: ['coffee', 'snacks'],
  },
  {
    id: 'tx-8',
    date: '2026-10-11',
    amount: 600.00,
    type: 'expenditure',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-2',
    categoryName: 'Entertainment',
    description: 'Cinema tickets and weekend outing',
    tags: ['leisure', 'weekend'],
  },
  {
    id: 'tx-9',
    date: '2026-10-12',
    amount: 2500.00,
    type: 'income',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-10',
    categoryName: 'Freelance & Side Income',
    description: 'Freelance design project payout',
    tags: ['freelance', 'extra'],
  },
  {
    id: 'tx-10',
    date: '2026-10-13',
    amount: 620.00,
    type: 'expenditure',
    accountId: 'acc-1',
    accountName: 'Current Cheque Account',
    categoryId: 'cat-8',
    categoryName: 'Books & Learning',
    description: 'Online technical references & books',
    tags: ['learning', 'books'],
  },
]

// Personal savings targets
export const initialGoals = [
  {
    id: 'goal-1',
    name: 'Future Investment Fund',
    targetAmount: 25000.00,
    currentAmount: 18500.00,
    targetDate: '2026-12-15',
    category: 'Investments',
    color: '#3b82f6',
  },
  {
    id: 'goal-2',
    name: 'Emergency Buffer (3 Months)',
    targetAmount: 20000.00,
    currentAmount: 14000.00,
    targetDate: '2026-11-30',
    category: 'Safety',
    color: '#10b981',
  },
  {
    id: 'goal-3',
    name: 'Tech Hardware Upgrade',
    targetAmount: 12000.00,
    currentAmount: 6000.00,
    targetDate: '2027-01-20',
    category: 'Gear',
    color: '#8b5cf6',
  },
]

// Helper functions for reading and writing data to localStorage safely
function getStored(key, fallback) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch (err) {
    console.warn(`Error reading ${key}:`, err)
    return fallback
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.warn(`Error saving ${key}:`, err)
  }
}

// Storage API with getters, setters, and reset functionality
export const StorageService = {
  getProfile: () => getStored(STORAGE_KEYS.PROFILE, initialProfile),
  saveProfile: (profile) => {
    setStored(STORAGE_KEYS.PROFILE, profile)
    return profile
  },

  getAccounts: () => getStored(STORAGE_KEYS.ACCOUNTS, initialAccounts),
  saveAccounts: (accounts) => {
    setStored(STORAGE_KEYS.ACCOUNTS, accounts)
    return accounts
  },

  getCategories: () => getStored(STORAGE_KEYS.CATEGORIES, initialCategories),
  saveCategories: (categories) => {
    setStored(STORAGE_KEYS.CATEGORIES, categories)
    return categories
  },

  getTransactions: () => getStored(STORAGE_KEYS.TRANSACTIONS, initialTransactions),
  saveTransactions: (transactions) => {
    setStored(STORAGE_KEYS.TRANSACTIONS, transactions)
    return transactions
  },

  getBudgets: () => getStored(STORAGE_KEYS.BUDGETS, initialBudgets),
  saveBudgets: (budgets) => {
    setStored(STORAGE_KEYS.BUDGETS, budgets)
    return budgets
  },

  getGoals: () => getStored(STORAGE_KEYS.GOALS, initialGoals),
  saveGoals: (goals) => {
    setStored(STORAGE_KEYS.GOALS, goals)
    return goals
  },

  // Reset to initial sample data
  resetToDefaults: () => {
    setStored(STORAGE_KEYS.PROFILE, initialProfile)
    setStored(STORAGE_KEYS.ACCOUNTS, initialAccounts)
    setStored(STORAGE_KEYS.CATEGORIES, initialCategories)
    setStored(STORAGE_KEYS.TRANSACTIONS, initialTransactions)
    setStored(STORAGE_KEYS.BUDGETS, initialBudgets)
    setStored(STORAGE_KEYS.GOALS, initialGoals)
    return {
      profile: initialProfile,
      accounts: initialAccounts,
      categories: initialCategories,
      transactions: initialTransactions,
      budgets: initialBudgets,
      goals: initialGoals,
    }
  },

  // Clear all data for account deletion
  clearAll: () => {
    localStorage.removeItem(STORAGE_KEYS.PROFILE)
    localStorage.removeItem(STORAGE_KEYS.ACCOUNTS)
    localStorage.removeItem(STORAGE_KEYS.CATEGORIES)
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS)
    localStorage.removeItem(STORAGE_KEYS.BUDGETS)
    localStorage.removeItem(STORAGE_KEYS.GOALS)
    const emptyProfile = {
      name: '',
      email: '',
      photoUrl: '',
      bio: '',
      joinedDate: new Date().toISOString().slice(0, 10),
      currency: 'ZAR (R)',
    }
    setStored(STORAGE_KEYS.PROFILE, emptyProfile)
    setStored(STORAGE_KEYS.ACCOUNTS, [])
    setStored(STORAGE_KEYS.CATEGORIES, [])
    setStored(STORAGE_KEYS.TRANSACTIONS, [])
    setStored(STORAGE_KEYS.BUDGETS, [])
    setStored(STORAGE_KEYS.GOALS, [])
    return {
      profile: emptyProfile,
      accounts: [],
      categories: [],
      transactions: [],
      budgets: [],
      goals: [],
    }
  },
}
