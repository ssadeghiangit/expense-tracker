import { useContext } from 'react'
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
  const totalIncome = calculateTotal(transactions, 'income')
  const totalExpenses = calculateTotal(transactions, 'expense')
  const balance = calculateBalance(totalIncome, totalExpenses)
  const monthlyChartData = calculateMonthlyChartData(transactions)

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
