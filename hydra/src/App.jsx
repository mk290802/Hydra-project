
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router'
import HydraLayout from './Components/HydraLayout'
import Home from './Components/home'
import Accounts from './Components/Accounts'
import BudgetTable from './Components/Table'
import TransactionsCategories from './Components/TransactionsCategories'
import Bargraph from './Components/Bargraph'
import SavingsGoals from './Components/SavingsGoals'
import Profile from './Components/Profile'
import Welcoming from './Components/welcoming'
import AddCategory from './Components/category'

// connecting backend to frontend using api requests
import { apiRequest } from './services/hydraApi'
import {
  toFrontendCategory,
  toFrontendAccount,
  toFrontendTransaction,
  toFrontendBudget,
} from './services/mapping'


const unwrap = (data, key) => data?.[key] ?? data

const App = () => {
  const [hasCompletedSetup, setHasCompletedSetup] = useState(
  () => localStorage.getItem('hydra_onboarded') === 'true'
)
  const navigate = useNavigate()

const pageNav = (page) => {
  const routes = {
    home: '/dashboard',
    dashboard: '/dashboard',
    accounts: '/accounts',
    budgets: '/budgets',
    explore: '/budgets',
    transactions: '/transactions',
    categories: '/categories',
    addCategory: '/categories',
    analytics: '/analytics',
    category: '/analytics',
    goals: '/goals',
    profile: '/profile',
  }

  navigate(routes[page] || '/')
}
const [profile, setProfile] = useState(() => {
  try {
    const savedProfile = localStorage.getItem('hydra_profile')
    return savedProfile
      ? JSON.parse(savedProfile)
      : { name: '', photoUrl: '' }
  } catch {
    return { name: '', photoUrl: '' }
  }
})
// declaring our state variables 
  const [accounts, setAccounts] = useState([])
  const [categories, setCategories] = useState([])
  const [transactions, setTransactions] = useState([])
  const [budgets, setBudgets] = useState([])
  const [goals, setGoals] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Loading data from the backend when Hydra starts.
  useEffect(() => {
    let cancelled = false

    const loadData = async () => {
      setLoading(true)
      setError('')

      try {
        const [
          categoriesData,
          accountsData,
          transactionsData,
          budgetsData,
          goalsData,
        ] = await Promise.all([
          apiRequest('/categories'),
          apiRequest('/accounts'),
          apiRequest('/transactions'),
          apiRequest('/budgets'),
          apiRequest('/goals')
        ])

        if (cancelled) return

        setCategories(
          (Array.isArray(categoriesData) ? categoriesData : [])
            .map(toFrontendCategory)
        )

        setAccounts(
          (Array.isArray(accountsData) ? accountsData : [])
            .map(toFrontendAccount)
        )

        setTransactions(
          (Array.isArray(transactionsData) ? transactionsData : [])
            .map(toFrontendTransaction)
        )

        setBudgets(
          (Array.isArray(budgetsData) ? budgetsData : [])
            .map(toFrontendBudget)
        )

        setGoals(
  (Array.isArray(goalsData) ? goalsData : []).map((goal) => ({
    id: goal.id,
    name: goal.name,
    targetAmount: Number(goal.target_amount),
    currentAmount: Number(goal.current_amount),
    targetDate: goal.target_date
      ? String(goal.target_date).slice(0, 10)
      : '',
    category: goal.category,
    color: goal.color ?? undefined,
  }))
)
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Could not load Hydra data.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [])

//saving user name and profile after reload(existing user )
const handleContinueFromWelcome = (name) => {
  const updatedProfile = { ...profile, name }

  setProfile(updatedProfile)
  localStorage.setItem('hydra_profile', JSON.stringify(updatedProfile))
  localStorage.setItem('hydra_onboarded', 'true')

  setHasCompletedSetup(true)
  pageNav('home')
}


  
const handleUpdateProfile = (updatedProfile) => {
  setProfile(updatedProfile)
  localStorage.setItem('hydra_profile', JSON.stringify(updatedProfile))
}


  // ACCOUNTS

  const handleAddAccount = async (newAccount) => {
    try {
      setError('')

      const result = await apiRequest('/accounts', {
        method: 'POST',
        body: JSON.stringify({
          type: newAccount.type,
          opening_balance: Number(
            newAccount.opening_balance ?? newAccount.balance ?? 0
          ),
        }),
      })

      const savedAccount = toFrontendAccount(
        unwrap(result, 'account')
      )

      setAccounts((previous) => [savedAccount, ...previous])
    } catch (err) {
      setError(err.message || 'Could not add the account.')
    }
  }

  const handleUpdateAccount = async (updatedAccount) => {
    try {
      setError('')

      const result = await apiRequest(
        `/accounts/${updatedAccount.id}`,
        {
          method: 'PUT',
          body: JSON.stringify({
            type: updatedAccount.type,
            opening_balance: Number(
              updatedAccount.opening_balance ?? updatedAccount.balance ?? 0
            ),
          }),
        }
      )

      const savedAccount = toFrontendAccount(
        unwrap(result, 'account')
      )

      setAccounts((previous) =>
        previous.map((account) =>
          account.id === savedAccount.id
            ? { ...account, ...savedAccount, balance: Number(savedAccount.balance ?? account.balance ?? 0) }
            : account
        )
      )
    } catch (err) {
      setError(err.message || 'Could not update the account.')
    }
  }

  const handleDeleteAccount = async (accountId) => {
    try {
      setError('')
      await apiRequest(`/accounts/${accountId}`, { method: 'DELETE' })

      setAccounts((previous) =>
        previous.filter((account) => account.id !== String(accountId))
      )
    } catch (err) {
      setError(err.message || 'Could not delete the account.')
    }
  }

  // TRANSACTIONS

  const handleAddTransaction = async (newTransaction) => {
    try {
      setError('')

      // The backend accepts "income" and "expense".
      const backendType =
        newTransaction.type === 'income' ? 'income' : 'expense'

      const result = await apiRequest('/transactions', {
        method: 'POST',
        body: JSON.stringify({
          type: backendType,
          amount: Number(newTransaction.amount),
          date: newTransaction.date,
          category_id: newTransaction.categoryId
            ? Number(newTransaction.categoryId)
            : null,
          account_id: newTransaction.accountId
            ? Number(newTransaction.accountId)
            : null,
          description: newTransaction.description ?? '',
        }),
      })

      const savedTransaction = {
        ...toFrontendTransaction(unwrap(result, 'transaction')),
        accountName: newTransaction.accountName ?? '',
        categoryName: newTransaction.categoryName ?? '',
      }

      setTransactions((previous) => [savedTransaction, ...previous])

      // Refresh account balances because the backend calculates them.
      const accountsData = await apiRequest('/accounts')
      setAccounts(
        (Array.isArray(accountsData) ? accountsData : [])
          .map(toFrontendAccount)
      )

      // Refresh category spending after an expense.
      const categoriesData = await apiRequest('/categories')
      setCategories(
        (Array.isArray(categoriesData) ? categoriesData : [])
          .map(toFrontendCategory)
      )
    } catch (err) {
      setError(err.message || 'Could not add the transaction.')
    }
  }

  const handleUpdateTransaction = async (updatedTransaction) => {
    const previousTransaction = transactions.find(
      (transaction) => transaction.id === updatedTransaction.id
    )
    const optimisticTransaction = {
      ...updatedTransaction,
      amount: Number(updatedTransaction.amount),
    }

    setTransactions((previous) =>
      previous.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? optimisticTransaction
          : transaction
      )
    )

    try {
      setError('')

      const result = await apiRequest(
        `/transactions/${updatedTransaction.id}`,
        {
          method: 'PUT',
          body: JSON.stringify({
            type:
              updatedTransaction.type === 'income'
                ? 'income'
                : 'expense',
            amount: Number(updatedTransaction.amount),
            date: updatedTransaction.date,
            category_id: updatedTransaction.categoryId
              ? Number(updatedTransaction.categoryId)
              : null,
            account_id: updatedTransaction.accountId
              ? Number(updatedTransaction.accountId)
              : null,
            description: updatedTransaction.description ?? '',
          }),
        }
      )

      const savedTransaction = {
        ...toFrontendTransaction(unwrap(result, 'transaction')),
        accountName: updatedTransaction.accountName ?? '',
        categoryName: updatedTransaction.categoryName ?? '',
      }

      setTransactions((previous) =>
        previous.map((transaction) =>
          transaction.id === savedTransaction.id
            ? savedTransaction
            : transaction
        )
      )
    } catch (err) {
      if (previousTransaction) {
        setTransactions((previous) =>
          previous.map((transaction) =>
            transaction.id === updatedTransaction.id
              ? previousTransaction
              : transaction
          )
        )
      }
      setError(err.message || 'Could not update the transaction.')
      return
    }

    try {
      const [accountsData, categoriesData] = await Promise.all([
        apiRequest('/accounts'),
        apiRequest('/categories'),
      ])

      setAccounts(
        (Array.isArray(accountsData) ? accountsData : [])
          .map(toFrontendAccount)
      )
      setCategories(
        (Array.isArray(categoriesData) ? categoriesData : [])
          .map(toFrontendCategory)
      )
    } catch (err) {
      setError(err.message || 'Could not refresh transaction details.')
    }
  }

  const handleDeleteTransaction = async (transactionId) => {
    try {
      setError('')
      await apiRequest(`/transactions/${transactionId}`, {
        method: 'DELETE',
      })

      setTransactions((previous) =>
        previous.filter(
          (transaction) => transaction.id !== String(transactionId)
        )
      )

      const [accountsData, categoriesData] = await Promise.all([
        apiRequest('/accounts'),
        apiRequest('/categories'),
      ])

      setAccounts(
        (Array.isArray(accountsData) ? accountsData : [])
          .map(toFrontendAccount)
      )
      setCategories(
        (Array.isArray(categoriesData) ? categoriesData : [])
          .map(toFrontendCategory)
      )
    } catch (err) {
      setError(err.message || 'Could not delete the transaction.')
    }
  }

  // CATEGORIES

  const handleAddCategory = async (newCategory) => {
    try {
      setError('')

      const result = await apiRequest('/categories', {
        method: 'POST',
       body: JSON.stringify({
  name: newCategory.name,
  symbol: newCategory.symbol,
  type: newCategory.type,
  color: newCategory.color,
  budget: Number(newCategory.defaultBudget ?? newCategory.budget ?? 0),
}),
      })

      const savedCategory = toFrontendCategory(
        unwrap(result, 'category')
      )

      setCategories((previous) => [...previous, savedCategory])

      // Create a monthly budget if the category has a default budget.
      const defaultBudget = Number(
        newCategory.defaultBudget ?? newCategory.budget ?? 0
      )

      if (defaultBudget > 0) {
        const now = new Date()
        const month = `${now.getFullYear()}-${String(
          now.getMonth() + 1
        ).padStart(2, '0')}-01`

        const budgetResult = await apiRequest('/budgets', {
          method: 'POST',
          body: JSON.stringify({
            category_id: Number(savedCategory.id),
            month,
            planned_amount: defaultBudget,
          }),
        })

        const savedBudget = toFrontendBudget(
          unwrap(budgetResult, 'budget')
        )

        setBudgets((previous) => [...previous, savedBudget])
      }
    } catch (err) {
      setError(err.message || 'Could not add the category.')
    }
  }

  const handleUpdateCategory = async (updatedCategory) => {
    try {
      setError('')
      const newBudgetAmount = Number(
        updatedCategory.defaultBudget ?? updatedCategory.budget ?? 0
      )

      const result = await apiRequest(
        `/categories/${updatedCategory.id}`,
        {
          method: 'PUT',
          body: JSON.stringify({
            name: updatedCategory.name,
            symbol: updatedCategory.symbol,
            type: updatedCategory.type,
            color: updatedCategory.color,
            budget: newBudgetAmount,
          }),
        }
      )

      const savedCategory = toFrontendCategory(
        unwrap(result, 'category')
      )

      setCategories((previous) =>
        previous.map((category) =>
          category.id === savedCategory.id ? savedCategory : category
        )
      )

      // also update the budget on the budgets page so they match
      const existingBudget = budgets.find(
        (b) => String(b.categoryId) === String(savedCategory.id)
      )

      if (existingBudget) {
        const budgetResult = await apiRequest(
          `/budgets/${existingBudget.id}`,
          {
            method: 'PUT',
            body: JSON.stringify({
              category_id: Number(savedCategory.id),
              planned_amount: newBudgetAmount,
            }),
          }
        )
        const savedBudget = {
          ...toFrontendBudget(unwrap(budgetResult, 'budget')),
          categoryName: savedCategory.name,
        }
        setBudgets((previous) =>
          previous.map((b) =>
            b.id === savedBudget.id ? savedBudget : b
          )
        )
      } else if (newBudgetAmount > 0) {
        const now = new Date()
        const month = `${now.getFullYear()}-${String(
          now.getMonth() + 1
        ).padStart(2, '0')}-01`

        const budgetResult = await apiRequest('/budgets', {
          method: 'POST',
          body: JSON.stringify({
            category_id: Number(savedCategory.id),
            month,
            planned_amount: newBudgetAmount,
          }),
        })
        const savedBudget = {
          ...toFrontendBudget(unwrap(budgetResult, 'budget')),
          categoryName: savedCategory.name,
        }
        setBudgets((previous) => [...previous, savedBudget])
      }
    } catch (err) {
      setError(err.message || 'Could not update the category.')
    }
  }

  const handleDeleteCategory = async (categoryId) => {
    try {
      setError('')
      await apiRequest(`/categories/${categoryId}`, {
        method: 'DELETE',
      })

      setCategories((previous) =>
        previous.filter((category) => category.id !== String(categoryId))
      )

      setTransactions((previous) =>
        previous.map((transaction) =>
          transaction.categoryId === String(categoryId)
            ? { ...transaction, categoryId: '', categoryName: '' }
            : transaction
        )
      )

      setBudgets((previous) =>
        previous.filter(
          (budget) => budget.categoryId !== String(categoryId)
        )
      )
    } catch (err) {
      setError(err.message || 'Could not delete the category.')
    }
  }

  // BUDGETS

  const handleAddBudget = async (newBudget) => {
    try {
      setError('')

      const result = await apiRequest('/budgets', {
        method: 'POST',
        body: JSON.stringify({
          category_id: Number(newBudget.categoryId),
          month:
            newBudget.month ||
            `${new Date().getFullYear()}-${String(
              new Date().getMonth() + 1
            ).padStart(2, '0')}-01`,
          planned_amount: Number(newBudget.monthlyLimit),
        }),
      })

      const savedBudget = toFrontendBudget(
        unwrap(result, 'budget')
      )

      setBudgets((previous) => [...previous, savedBudget])
    } catch (err) {
      setError(err.message || 'Could not add the budget.')
    }
  }

  const handleUpdateBudget = async (updatedBudget) => {
    try {
      setError('')
      const newLimit = Number(updatedBudget.monthlyLimit)
      const catId = updatedBudget.categoryId
      const month =
        updatedBudget.month ||
        `${new Date().getFullYear()}-${String(
          new Date().getMonth() + 1
        ).padStart(2, '0')}-01`

      const existingBudget = budgets.find(
        (b) =>
          String(b.id) === String(updatedBudget.id) ||
          String(b.categoryId) === String(catId)
      )

      if (existingBudget) {
        const result = await apiRequest(
          `/budgets/${existingBudget.id}`,
          {
            method: 'PUT',
            body: JSON.stringify({
              category_id: Number(catId),
              month,
              planned_amount: newLimit,
            }),
          }
        )

        const savedBudget = {
          ...toFrontendBudget(unwrap(result, 'budget')),
          categoryName: updatedBudget.categoryName,
        }

        setBudgets((previous) =>
          previous.map((budget) =>
            budget.id === savedBudget.id ? savedBudget : budget
          )
        )
      } else {
        const result = await apiRequest('/budgets', {
          method: 'POST',
          body: JSON.stringify({
            category_id: Number(catId),
            month,
            planned_amount: newLimit,
          }),
        })

        const savedBudget = {
          ...toFrontendBudget(unwrap(result, 'budget')),
          categoryName: updatedBudget.categoryName,
        }

        setBudgets((previous) => [...previous, savedBudget])
      }

      // update the category budget too so the categories page stays in sync
      if (catId) {
        const catResult = await apiRequest(`/categories/${catId}`, {
          method: 'PUT',
          body: JSON.stringify({
            name: updatedBudget.categoryName,
            budget: newLimit,
          }),
        })

        const savedCategory = toFrontendCategory(
          unwrap(catResult, 'category')
        )

        setCategories((previous) =>
          previous.map((category) =>
            category.id === savedCategory.id ? savedCategory : category
          )
        )
      }
    } catch (err) {
      setError(err.message || 'Could not update the budget.')
    }
  }

  // deleting a budget also deletes its category
  const handleDeleteBudget = async (budgetId, categoryId) => {
    const targetCategoryId =
      categoryId ||
      budgets.find((b) => String(b.id) === String(budgetId))?.categoryId

    if (targetCategoryId) {
      await handleDeleteCategory(targetCategoryId)
      return
    }

    try {
      setError('')
      await apiRequest(`/budgets/${budgetId}`, {
        method: 'DELETE',
      })

      setBudgets((previous) =>
        previous.filter((budget) => budget.id !== String(budgetId))
      )
    } catch (err) {
      setError(err.message || 'Could not delete the budget.')
    }
  }

  
  // SAVINGS GOALS

  const handleAddGoal = async (newGoal) => {
    try {
      setError('')

      const savedGoal = await apiRequest('/goals', {
        method: 'POST',
        body: JSON.stringify({
          id: newGoal.id,
          name: newGoal.name,
          target_amount: Number(newGoal.targetAmount),
          current_amount: Number(newGoal.currentAmount ?? 0),
          target_date: newGoal.targetDate || null,
          category: newGoal.category,
          color: newGoal.color ?? null,
        }),
      })

      setGoals((previous) => [
        {
          id: savedGoal.id,
          name: savedGoal.name,
          targetAmount: Number(savedGoal.target_amount),
          currentAmount: Number(savedGoal.current_amount),
          targetDate: savedGoal.target_date
            ? String(savedGoal.target_date).slice(0, 10)
            : '',
          category: savedGoal.category,
          color: savedGoal.color ?? undefined,
        },
        ...previous,
      ])
    } catch (err) {
      setError(err.message || 'Could not save savings goal.')
    }
  }

  const handleUpdateGoal = async (updatedGoal) => {
    try {
      setError('')

      const savedGoal = await apiRequest(
        `/goals/${encodeURIComponent(updatedGoal.id)}`,
        {
          method: 'PUT',
          body: JSON.stringify({
            name: updatedGoal.name,
            target_amount: Number(updatedGoal.targetAmount),
            current_amount: Number(updatedGoal.currentAmount),
          }),
        }
      )

      setGoals((previous) =>
        previous.map((goal) =>
          goal.id === savedGoal.id
            ? {
                ...goal,
                name: savedGoal.name,
                targetAmount: Number(savedGoal.target_amount),
                currentAmount: Number(savedGoal.current_amount),
              }
            : goal
        )
      )
    } catch (err) {
      setError(err.message || 'Could not update savings goal.')
    }
  }

  const handleDeleteGoal = async (goalId) => {
    try {
      setError('')

      await apiRequest(`/goals/${encodeURIComponent(goalId)}`, {
        method: 'DELETE',
      })

      setGoals((previous) =>
        previous.filter((goal) => goal.id !== goalId)
      )
    } catch (err) {
      setError(err.message || 'Could not delete savings goal.')
    }
  }

  const handleContributeGoal = async (goalId, amount) => {
    const numberAmount = Number(amount)
    if (!Number.isFinite(numberAmount) || numberAmount <= 0) return

    const goal = goals.find((item) => item.id === goalId)
    if (!goal) return

    try {
      setError('')

      const savedGoal = await apiRequest(
        `/goals/${encodeURIComponent(goalId)}`,
        {
          method: 'PUT',
          body: JSON.stringify({
            current_amount:
              Number(goal.currentAmount ?? 0) + numberAmount,
          }),
        }
      )

      setGoals((previous) =>
        previous.map((item) =>
          item.id === goalId
            ? {
                ...item,
                currentAmount: Number(savedGoal.current_amount),
              }
            : item
        )
      )
    } catch (err) {
      setError(err.message || 'Could not record savings contribution.')
    }
  }


//deleting the user profile and making them a new user when they open the app again 

const handleDeleteProfile = async () => {
  try {
    await apiRequest('/profile/data', {
      method: 'DELETE',
    })

    // Clear saved profile information
    localStorage.removeItem('hydra_profile')
    localStorage.removeItem('hydra_onboarded')

    // Clear the profile
    setProfile({ name: '', photoUrl: '' })
    setHasCompletedSetup(false)

    // Clear all financial data from the frontend
    setAccounts([])
    setCategories([])
    setTransactions([])
    setBudgets([])
    setGoals([])

    // Clear any previous loading errors
    setError('')

    // Return to the home page
    pageNav('home')
  } catch (error) {
    console.error('Unable to delete profile data:', error)
    alert('Could not delete your profile data. Please try again.')
  }
}


  // Show loading while the backend data is being fetched.
  if (loading) {
    return <div className="hydra-app">Loading Hydra...</div>
  }

  // Keep the app visible if the backend request fails.
  if (error && !hasCompletedSetup) {
    return (
      <div className="hydra-app">
        <p role="alert">{error}</p>
        <button onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    )
  }

  
  if (!hasCompletedSetup) {
    return <Welcoming onContinue={handleContinueFromWelcome} />
  }
// here we are now adding our routes 
  return (
    <Routes>
      <Route
        element={
          <HydraLayout
            profile={profile}
            error={error}
            setError={setError}
          />
        }
      >
        <Route
          index
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/dashboard"
          element={
            <Home
              accounts={accounts}
              transactions={transactions}
              budgets={budgets}
              goals={goals}
              profile={profile}
              pageNav={pageNav}
            />
          }
        />

        <Route
          path="/accounts"
          element={
            <Accounts
              accounts={accounts}
              transactions={transactions}
              profile={profile}
              onAddAccount={handleAddAccount}
              onUpdateAccount={handleUpdateAccount}
              onDeleteAccount={handleDeleteAccount}
              pageNav={pageNav}
            />
          }
        />

        <Route
          path="/budgets"
          element={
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
          }
        />

        <Route
          path="/transactions"
          element={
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
          }
        />

        <Route
          path="/categories"
          element={
            <AddCategory
              categories={categories}
              profile={profile}
              onAddCategory={handleAddCategory}
              onUpdateCategory={handleUpdateCategory}
              onDeleteCategory={handleDeleteCategory}
              pageNav={pageNav}
            />
          }
        />

        <Route
          path="/analytics"
          element={
            <Bargraph
              transactions={transactions}
              profile={profile}
              pageNav={pageNav}
            />
          }
        />

        <Route
          path="/goals"
          element={
            <SavingsGoals
              goals={goals}
              profile={profile}
              onAddGoal={handleAddGoal}
              onUpdateGoal={handleUpdateGoal}
              onDeleteGoal={handleDeleteGoal}
              onContributeGoal={handleContributeGoal}
              pageNav={pageNav}
            />
          }
        />

        <Route
          path="/profile"
          element={
            <Profile
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onDeleteProfile={handleDeleteProfile}
              pageNav={pageNav}
            />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}




export default App
