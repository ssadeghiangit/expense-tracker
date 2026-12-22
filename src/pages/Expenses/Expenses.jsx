import './Expenses.css'
import { useState, useContext } from 'react'
import TransactionContext from '../../context/TransactionContext'
import TransactionTable from '../../components/TransactionTable/TransactionTable'
import Modal from '../../components/Modal/modal'
import AddTransactionForm from '../../components/AddTransactionForm/AddTransactionForm'
import EmptyState from '../../components/EmptyState/EmptyState'

function Expenses() {
  const { transactions } = useContext(TransactionContext)

  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="app-container">
      <div className="expenses-toolbar">
        <h1>تراکنش‌ها</h1>

        <button
          className="add-transaction-button"
          onClick={() => setIsModalOpen(true)}
        >
          <span className="add-icon">+</span>
          <span>افزودن تراکنش</span>
        </button>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="افزودن تراکنش"
      >
        <AddTransactionForm
          onSuccess={() => setIsModalOpen(false)}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {transactions.length > 0 ? <TransactionTable /> : <EmptyState />}
    </div>
  )
}

export default Expenses
