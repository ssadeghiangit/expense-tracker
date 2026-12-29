import { useContext, useMemo } from 'react'
import TransactionContext from '../../context/TransactionContext'
import {
  calculateTotal,
  calculateBalance,
  calculateMonthlyChartData,
} from '../../utils/dashboardUtils'

import SummaryCards from './components/SummaryCards'
import MonthlyChart from './components/MonthlyChart'
import MonthlyBalanceChart from './components/MonthlyBalanceChart'

import './Dashboard.css'

function Dashboard() {
  const { transactions } = useContext(TransactionContext)

  const totalIncome = useMemo(
    () => calculateTotal(transactions, 'income'),
    [transactions],
  )
  const totalExpenses = useMemo(
    () => calculateTotal(transactions, 'expense'),
    [transactions],
  )
  const balance = useMemo(
    () => calculateBalance(totalIncome, totalExpenses),
    [totalIncome, totalExpenses],
  )

  const monthlyChartData = useMemo(
    () => calculateMonthlyChartData(transactions),
    [transactions],
  )

  return (
    <div className="dashboard-container">
      <div className="dashboard-title">
        <h1>داشبورد</h1>
      </div>
      <SummaryCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
      />
      <MonthlyChart data={monthlyChartData} />
      <MonthlyBalanceChart data={monthlyChartData} />
    </div>
  )
}

export default Dashboard
