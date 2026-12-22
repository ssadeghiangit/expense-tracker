import { createContext, useReducer, useEffect } from 'react'
import transactionReducer from '../reducers/transactionReducer'

const TransactionContext = createContext(null)

// خواندن اطلاعات اولیه

function getInitialTransactions() {
  const savedTransactions = localStorage.getItem('expenseTrackerData')

  return savedTransactions ? JSON.parse(savedTransactions) : []
}
// ساخت provider

function TransactionProvider({ children }) {
  const [transactions, dispatch] = useReducer(
    transactionReducer,
    undefined,
    getInitialTransactions,
  )
  useEffect(() => {
    localStorage.setItem('expenseTrackerData', JSON.stringify(transactions))
  }, [transactions])

  return (
    <TransactionContext.Provider value={{ transactions, dispatch }}>
      {children}
    </TransactionContext.Provider>
  )
}

export { TransactionProvider }
export default TransactionContext
