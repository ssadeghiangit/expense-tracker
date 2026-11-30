import { useState } from 'react'
import TransactionTable from './components/TransactionTable/TransactionTable'
import transactions from './data/transactions'
import './App.css'
import Modal from './components/Modal/Modal'
import AddTransactionForm from './components/AddTransactionForm/AddTransactionForm'

function App() {
  const [transactionsList, setTransactionsList] = useState(transactions)
  const [isModalOpen, setIsModalOpen] = useState(false)
  function handleAddTransaction(newTransaction) {
  setTransactionsList((prevTransactions) => [
    ...prevTransactions,
    {
      ...newTransaction,
      id: Date.now(),
    },
  ])

  setIsModalOpen(false)
}
  return (
    <main className="app-container">
      <button onClick={() => setIsModalOpen(true)}>
  افزودن تراکنش
</button>
 <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
  <h2>افزودن تراکنش</h2>
  <AddTransactionForm onAddTransaction={handleAddTransaction} />
</Modal>

      <TransactionTable title="تراکنش‌ها" transactions={transactionsList} />
    </main>
  )
  
}

export default App
