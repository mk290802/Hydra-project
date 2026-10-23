

export const toFrontendCategory = (category) => ({
  ...category,
  id: String(category.id),
  name: category.name,
  symbol: category.symbol || '🏷️',
  color: category.color || '#3b82f6',
  budget: Number(category.budget ?? 0),
  spent: Number(category.spent ?? 0),
  defaultBudget: Number(category.budget ?? 0),
  type: category.type || 'expenditure',
})


export const toFrontendAccount = (account) => ({
  ...account,
  id: String(account.id),
  type: account.type,
  name: account.type,
  balance: Number(account.balance ?? account.opening_balance ?? 0),
  opening_balance: Number(account.opening_balance ?? 0),
})

export const toFrontendTransaction = (transaction) => ({
  ...transaction,
  id: String(transaction.id),
  type: transaction.type === 'expense' ? 'expenditure' : transaction.type,
  amount: Number(transaction.amount ?? 0),
  categoryId: transaction.category_id
    ? String(transaction.category_id)
    : '',
  categoryName:
    transaction.category_name ??
    (transaction.type === 'income' ? 'Income' : ''),
  accountId: transaction.account_id
    ? String(transaction.account_id)
    : '',
  accountName: transaction.account_type ?? '',
  description: transaction.description ?? '',
  date: transaction.date
    ? String(transaction.date).slice(0, 10)
    : '',
})

export const toFrontendBudget = (budget) => ({
  ...budget,
  id: String(budget.id),
  categoryId: String(budget.category_id),
  categoryName: budget.category_name ?? '',
  monthlyLimit: Number(budget.planned_amount ?? 0),
  period: 'Monthly',
  month: budget.month ? String(budget.month).slice(0, 10) : '',
})
