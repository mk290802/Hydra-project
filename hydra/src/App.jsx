import { useState, useEffect } from 'react'
import Home from './Components/home'
import Accounts from './Components/Accounts'
import BudgetTable from './Components/Table'
import TransactionsCategories from './Components/TransactionsCategories'
import Bargraph from './Components/Bargraph'
import SavingsGoals from './Components/SavingsGoals'
import Profile from './Components/Profile'
import Welcoming from './Components/welcoming'
import AddCategory from './Components/category'


import { StorageService } from './services/storage'

const App = () => {
  // Onboarding state: gates the app until the user clicks through the welcome splash
  const [hasOnboarded, setHasOnboarded] = useState(() => StorageService.getOnboarded())

  // Navigation state - defaults to Dashboard
  const [nav, pageNav] = useState('home')

  // Load initial data from localStorage (or seed defaults if first time)
  const [profile, setProfile] = useState(() => StorageService.getProfile())
  const [accounts, setAccounts] = useState(() => StorageService.getAccounts())
  const [categories, setCategories] = useState(() => StorageService.getCategories())
  const [transactions, setTransactions] = useState(() => StorageService.getTransactions())
  const [budgets, setBudgets] = useState(() => StorageService.getBudgets())
  const [goals, setGoals] = useState(() => StorageService.getGoals())

  // Save changes to localStorage whenever state updates
  useEffect(() => {
    StorageService.saveProfile(profile)
  }, [profile])

  useEffect(() => {
    StorageService.saveAccounts(accounts)
  }, [accounts])

  useEffect(() => {
    StorageService.saveCategories(categories)
  }, [categories])

  useEffect(() => {
    StorageService.saveTransactions(transactions)
  }, [transactions])

  useEffect(() => {
    StorageService.saveBudgets(budgets)
  }, [budgets])

  useEffect(() => {
    StorageService.saveGoals(goals)
  }, [goals])

  // --- Onboarding Handler ---
  const handleContinueFromWelcome = () => {
    StorageService.setOnboarded(true)
    setHasOnboarded(true)
    pageNav('home')
  }

  // --- Profile Handler ---
  const handleUpdateProfile = (updated) => {
    setProfile(updated)
  }

  // --- Accounts Handlers ---
  const handleAddAccount = (newAcc) => {
    setAccounts(prev => [newAcc, ...prev])
  }

  const handleUpdateAccount = (updatedAcc) => {
    setAccounts(prev => prev.map(a => a.id === updatedAcc.id ? updatedAcc : a))
  }

  const handleDeleteAccount = (accId) => {
    setAccounts(prev => prev.filter(a => a.id !== accId))
  }

  // Record transfer between accounts
  const handleTransferFunds = ({ fromAccountId, toAccountId, amount, description, date }) => {
    const numAmount = Number(amount)
    const fromAcc = accounts.find(a => a.id === fromAccountId)
    const toAcc = accounts.find(a => a.id === toAccountId)

    if (!fromAcc || !toAcc || numAmount <= 0) return

    // Update balances on both accounts
    setAccounts(prev => prev.map(a => {
      if (a.id === fromAccountId) return { ...a, balance: Number(a.balance) - numAmount }
      if (a.id === toAccountId) return { ...a, balance: Number(a.balance) + numAmount }
      return a
    }))

    // Add transfer record to transactions ledger
    const newTx = {
      id: `tx-${Date.now()}`,
      date: date || new Date().toISOString().split('T')[0],
      amount: numAmount,
      type: 'transfer',
      accountId: fromAccountId,
      accountName: `${fromAcc.name} → ${toAcc.name}`,
      categoryId: 'cat-transfer',
      categoryName: 'Account Transfer',
      description: description || `Transfer from ${fromAcc.name} to ${toAcc.name}`,
      tags: ['transfer'],
    }

    setTransactions(prev => [newTx, ...prev])
  }

  // --- Transactions Handlers ---
  const handleAddTransaction = (newTx) => {
    setTransactions(prev => [newTx, ...prev])

    // Update the linked account's balance
    setAccounts(prev => prev.map(a => {
      if (a.id === newTx.accountId) {
        const change = newTx.type === 'income' ? Number(newTx.amount) : -Number(newTx.amount)
        return { ...a, balance: Number(a.balance) + change }
      }
      return a
    }))
  }

  const handleUpdateTransaction = (updatedTx) => {
    setTransactions(prev => prev.map(t => t.id === updatedTx.id ? updatedTx : t))
  }

  const handleDeleteTransaction = (txId) => {
    setTransactions(prev => prev.filter(t => t.id !== txId))
  }

  // --- Categories Handlers ---
  const handleAddCategory = (newCat) => {
    setCategories(prev => [...prev, newCat])
    // If it has a default budget, automatically create a budget entry too
    if (newCat.defaultBudget > 0 && newCat.type === 'expenditure') {
      const newBudget = {
        id: `bud-${Date.now()}`,
        categoryId: newCat.id,
        categoryName: newCat.name,
        monthlyLimit: Number(newCat.defaultBudget),
        period: 'Monthly',
      }
      setBudgets(prev => [...prev, newBudget])
    }
  }

  const handleUpdateCategory = (updatedCat) => {
    setCategories(prev => prev.map(c => c.id === updatedCat.id ? updatedCat : c))
  }

  const handleDeleteCategory = (catId) => {
    setCategories(prev => prev.filter(c => c.id !== catId))
    setBudgets(prev => prev.filter(b => b.categoryId !== catId))
  }

  // --- Budgets Handlers ---
  const handleAddBudget = (newBud) => {
    setBudgets(prev => [...prev, newBud])
  }

  const handleUpdateBudget = (updatedBud) => {
    setBudgets(prev => prev.map(b => b.id === updatedBud.id ? updatedBud : b))
  }

  const handleDeleteBudget = (budId) => {
    setBudgets(prev => prev.filter(b => b.id !== budId))
  }

  // --- Savings Goals Handlers ---
  const handleAddGoal = (newGoal) => {
    setGoals(prev => [newGoal, ...prev])
  }

  const handleUpdateGoal = (updatedGoal) => {
    setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g))
  }

  const handleDeleteGoal = (goalId) => {
    setGoals(prev => prev.filter(g => g.id !== goalId))
  }

  // Record additional amount contributed towards a goal
  const handleContributeGoal = (goalId, amount) => {
    const numAmount = Number(amount)
    if (numAmount <= 0) return

    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        return { ...g, currentAmount: Number(g.currentAmount) + numAmount }
      }
      return g
    }))
  }

  // Handle deleting the user's account and clearing personal data
  const handleDeleteProfile = () => {
    const cleared = StorageService.clearAll()
    setProfile(cleared.profile)
    setAccounts(cleared.accounts)
    setCategories(cleared.categories)
    setTransactions(cleared.transactions)
    setBudgets(cleared.budgets)
    setGoals(cleared.goals)
    setHasOnboarded(false)
    pageNav('home')
  }

  // Gating check: on a fresh session or after account deletion, render ONLY the welcoming splash
  if (!hasOnboarded) {
    return <Welcoming onContinue={handleContinueFromWelcome} />
  }

  return (
    <div className="hydra-app">
      {nav === 'home' && (
        <Home
          accounts={accounts}
          transactions={transactions}
          budgets={budgets}
          goals={goals}
          profile={profile}
          pageNav={pageNav}
        />
      )}

      {nav === 'accounts' && (
        <Accounts
          accounts={accounts}
          transactions={transactions}
          profile={profile}
          onAddAccount={handleAddAccount}
          onUpdateAccount={handleUpdateAccount}
          onDeleteAccount={handleDeleteAccount}
          onTransferFunds={handleTransferFunds}
          pageNav={pageNav}
        />
      )}

      {(nav === 'budgets' || nav === 'explore') && (
        <BudgetTable
          budgets={budgets}
          categories={categories}
          transactions={transactions}
          profile={profile}
          onAddBudget={handleAddBudget}
          onUpdateBudget={handleUpdateBudget}
          onDeleteBudget={handleDeleteBudget}
          pageNav={pageNav}
        />
      )}

      {nav === 'transactions' && (
        <TransactionsCategories
          initialTab="transactions"
          transactions={transactions}
          accounts={accounts}
          categories={categories}
          profile={profile}
          onAddTransaction={handleAddTransaction}
          onUpdateTransaction={handleUpdateTransaction}
          onDeleteTransaction={handleDeleteTransaction}
          onAddCategory={handleAddCategory}
          onUpdateCategory={handleUpdateCategory}
          onDeleteCategory={handleDeleteCategory}
          pageNav={pageNav}
        />
      )}

      {(nav === 'categories' || nav === 'addCategory') && (
        <AddCategory
          categories={categories}
          transactions={transactions}
          profile={profile}
          onAddCategory={handleAddCategory}
          onUpdateCategory={handleUpdateCategory}
          onDeleteCategory={handleDeleteCategory}
          pageNav={pageNav}
        />
      )}

      {(nav === 'reports' || nav === 'category') && (
        <Bargraph
          transactions={transactions}
          profile={profile}
          pageNav={pageNav}
        />
      )}

      {nav === 'goals' && (
        <SavingsGoals
          goals={goals}
          profile={profile}
          onAddGoal={handleAddGoal}
          onUpdateGoal={handleUpdateGoal}
          onDeleteGoal={handleDeleteGoal}
          onContributeGoal={handleContributeGoal}
          pageNav={pageNav}
        />
      )}

      {nav === 'profile' && (
        <Profile
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
          onDeleteProfile={handleDeleteProfile}
          pageNav={pageNav}
        />
      )}
    </div>
  )
}

export default App