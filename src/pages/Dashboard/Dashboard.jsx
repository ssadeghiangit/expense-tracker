import { useContext } from 'react'
import TransactionContext from '../../context/TransactionContext'
import { calculateTotal, calculateBalance } from '../../utils/dashboardUtils'
import SummaryCards from './components/SummaryCards'

import './Dashboard.css'

function Dashboard() {
  const { transactions } = useContext(TransactionContext)
  const totalIncome = calculateTotal(transactions, 'income')
  const totalExpenses = calculateTotal(transactions, 'expense')
  const balance = calculateBalance(totalIncome, totalExpenses)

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
    </div>
  )
}

export default Dashboard
