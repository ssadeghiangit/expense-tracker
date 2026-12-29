export function calculateTotal(transactions, type) {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((total, transaction) => total + transaction.amount, 0)
}

export function calculateBalance(totalIncome, totalExpenses) {
  return totalIncome - totalExpenses
}

export function calculateMonthlyTotals(transactions) {
  const monthlyData = transactions.reduce((acc, transaction) => {
    const [year, month] = transaction.date.split('/')
    const monthKey = `${year}/${month}`
    if (!acc[monthKey]) {
      acc[monthKey] = {
        income: 0,
        expense: 0,
      }
    }

    if (transaction.type === 'income') {
      acc[monthKey].income += transaction.amount
    } else if (transaction.type === 'expense') {
      acc[monthKey].expense += transaction.amount
    }

    return acc
  }, {})

  return monthlyData
}

export function calculateMonthlyChartData(transactions) {
  const monthlyData = calculateMonthlyTotals(transactions)

  return Object.entries(monthlyData)
    .sort(([monthA], [monthB]) => monthA.localeCompare(monthB))
    .map(([month, data]) => ({
      month,
      income: data.income,
      expense: data.expense,
      balance: data.income - data.expense,
    }))
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('fa-IR').format(amount)
}
