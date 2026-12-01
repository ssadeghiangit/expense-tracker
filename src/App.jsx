import { useState } from 'react'
import TransactionTable from './components/TransactionTable/TransactionTable'
import transactions from './data/transactions'
import './App.css'
import Modal from './components/Modal/Modal'
import AddTransactionForm from './components/AddTransactionForm/AddTransactionForm'
import EmptyState from './components/EmptyState/EmptyState'

function App() {
  const [transactionsList, setTransactionsList] = useState(transactions)
  const [isModalOpen, setIsModalOpen] = useState(false)

  function handleAddTransaction(newTransaction) {
    setTransactionsList((prevTransactions) => [
      ...prevTransactions,
      {
        ...newTransaction,
        amount: Number(newTransaction.amount),
        id: Date.now(),
      },
    ])

    setIsModalOpen(false)
  }
  function handleDeleteTransaction(transactionId) {
    setTransactionsList((prevTransactions) =>
      prevTransactions.filter(
        (transaction) => transaction.id !== transactionId
      )
    )
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>تراکنش‌ها</h1>

        <button
          className="add-transaction-button"
          onClick={() => setIsModalOpen(true)}
        >
          <span className="add-icon">+</span>
          <span>افزودن تراکنش</span>
        </button>
      </header>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="افزودن تراکنش"
      >
        <AddTransactionForm
          onAddTransaction={handleAddTransaction}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {transactionsList.length > 0 ? (
        <TransactionTable
          transactions={transactionsList}
          onDeleteTransaction={handleDeleteTransaction}
        />

      ) : (
        <EmptyState />
      )}
    </main>
  )

}

export default App
