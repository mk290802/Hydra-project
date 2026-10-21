const STORAGE_KEYS = {
  ACCOUNTS: 'hydra_accounts',
  CATEGORIES: 'hydra_categories',
  TRANSACTIONS: 'hydra_transactions',
  BUDGETS: 'hydra_budgets',
  GOALS: 'hydra_goals',
  PROFILE: 'hydra_profile',
  ONBOARDED: 'hydra_onboarded',
}

const STORAGE_VERSION_KEY = 'hydra_data_version'
const CURRENT_VERSION = 'v3_clean_slate'

// Clean slate migration: purge leftover legacy demo data if detected
try {
  if (typeof window !== 'undefined' && window.localStorage) {
    const version = localStorage.getItem(STORAGE_VERSION_KEY)
    if (version !== CURRENT_VERSION) {
      const existingAccounts = localStorage.getItem(STORAGE_KEYS.ACCOUNTS)
      if (
        existingAccounts &&
        (existingAccounts.includes('acc-bank') ||
          existingAccounts.includes('acc-1') ||
          existingAccounts.includes('Standard Bank'))
      ) {
        localStorage.removeItem(STORAGE_KEYS.ACCOUNTS)
        localStorage.removeItem(STORAGE_KEYS.CATEGORIES)
        localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS)
        localStorage.removeItem(STORAGE_KEYS.BUDGETS)
        localStorage.removeItem(STORAGE_KEYS.GOALS)
        localStorage.removeItem(STORAGE_KEYS.PROFILE)
      }
      localStorage.setItem(STORAGE_VERSION_KEY, CURRENT_VERSION)
    }
  }
} catch {
  // Gracefully ignore storage access issues
}

// Clean default profile info
export const initialProfile = {
  name: '',
  photoUrl: '',
  joinedDate: new Date().toISOString().slice(0, 10),
  currency: 'ZAR (R)',
}

// Clean slate: no dummy accounts
export const initialAccounts = []

// Clean slate: no dummy categories
export const initialCategories = []

// Clean slate: no dummy budgets
export const initialBudgets = []

// Clean slate: no dummy transactions
export const initialTransactions = []

// Clean slate: no dummy goals
export const initialGoals = []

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
  getOnboarded: () => getStored(STORAGE_KEYS.ONBOARDED, false),
  setOnboarded: (value) => {
    setStored(STORAGE_KEYS.ONBOARDED, value)
    return value
  },

  getProfile: () => {
    const profile = getStored(STORAGE_KEYS.PROFILE, initialProfile)
    return {
      name: profile?.name || '',
      photoUrl: profile?.photoUrl || '',
      joinedDate: profile?.joinedDate || initialProfile.joinedDate,
      currency: profile?.currency || initialProfile.currency,
    }
  },
  saveProfile: (profile) => {
    const savedProfile = {
      name: profile.name || '',
      photoUrl: profile.photoUrl || '',
      joinedDate: profile.joinedDate || initialProfile.joinedDate,
      currency: profile.currency || initialProfile.currency,
    }
    setStored(STORAGE_KEYS.PROFILE, savedProfile)
    return savedProfile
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

  // Reset to clean slate
  resetToDefaults: () => {
    setStored(STORAGE_KEYS.PROFILE, initialProfile)
    setStored(STORAGE_KEYS.ACCOUNTS, [])
    setStored(STORAGE_KEYS.CATEGORIES, [])
    setStored(STORAGE_KEYS.TRANSACTIONS, [])
    setStored(STORAGE_KEYS.BUDGETS, [])
    setStored(STORAGE_KEYS.GOALS, [])
    setStored(STORAGE_KEYS.ONBOARDED, true)
    return {
      profile: initialProfile,
      accounts: [],
      categories: [],
      transactions: [],
      budgets: [],
      goals: [],
      onboarded: true,
    }
  },

  // Clear all data for account deletion / wipe
  clearAll: () => {
    localStorage.removeItem(STORAGE_KEYS.PROFILE)
    localStorage.removeItem(STORAGE_KEYS.ACCOUNTS)
    localStorage.removeItem(STORAGE_KEYS.CATEGORIES)
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS)
    localStorage.removeItem(STORAGE_KEYS.BUDGETS)
    localStorage.removeItem(STORAGE_KEYS.GOALS)
    localStorage.removeItem(STORAGE_KEYS.ONBOARDED)
    const emptyProfile = {
      name: '',
      photoUrl: '',
      joinedDate: new Date().toISOString().slice(0, 10),
      currency: 'ZAR (R)',
    }
    setStored(STORAGE_KEYS.PROFILE, emptyProfile)
    setStored(STORAGE_KEYS.ACCOUNTS, [])
    setStored(STORAGE_KEYS.CATEGORIES, [])
    setStored(STORAGE_KEYS.TRANSACTIONS, [])
    setStored(STORAGE_KEYS.BUDGETS, [])
    setStored(STORAGE_KEYS.GOALS, [])
    setStored(STORAGE_KEYS.ONBOARDED, false)
    return {
      profile: emptyProfile,
      accounts: [],
      categories: [],
      transactions: [],
      budgets: [],
      goals: [],
      onboarded: false,
    }
  },
}
