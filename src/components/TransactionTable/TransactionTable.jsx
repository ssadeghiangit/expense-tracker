import './TransactionTable.css'
import deleteIcon from '../../assets/Icons/delete.svg'

function formatDate(date) {
  return date.replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit])
}

function formatAmount(amount) {
  return amount.toLocaleString('fa-IR')
}
function TransactionTable({ transactions, onDeleteTransaction }) {
  return (
    <div className="transaction-table">

      <div className="desktop-table">
        <table>
          <thead>
            <tr>
              <th>تاریخ</th>
              <th>درآمد (تومان)</th>
              <th>هزینه (تومان)</th>
              <th>شرح</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{formatDate(transaction.date)}</td>

                <td className="income">
                  {transaction.type === 'income' ? (
                    <span dir="ltr">+{formatAmount(transaction.amount)}</span>
                  ) : (
                    '-'
                  )}
                </td>

                <td className="expense">
                  {transaction.type === 'expense' ? (
                    <span dir="ltr">-{formatAmount(transaction.amount)}</span>
                  ) : (
                    '-'
                  )}
                </td>

                <td>{transaction.description}</td>
                <td>
                  <button
                    type="button"
                    className="delete-transaction-button"
                    aria-label={`حذف تراکنش ${transaction.description}`}
                    onClick={() => onDeleteTransaction(transaction.id)}
                  >
                    <img src={deleteIcon} alt="" />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mobile-transactions">
        {transactions.map((transaction) => (

          <div className="transaction-card" key={transaction.id}>
            <div className="transaction-card-right">
              <span>{formatDate(transaction.date)}</span>

              <div className="transaction-card-description">
                {transaction.description}
              </div>
            </div>

            <div className="transaction-card-left">
              <span className={`transaction-card-amount ${transaction.type}`}>
                <span dir="ltr">
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatAmount(transaction.amount)}
                </span>
                <span>تومان</span>
              </span>

              <button
                type="button"
                className="delete-transaction-button"
                aria-label={`حذف تراکنش ${transaction.description}`}
                onClick={() => onDeleteTransaction(transaction.id)}
              >
                <img src={deleteIcon} alt="" />
              </button>
            </div>
          </div>

        ))}
      </div>
    </div>
  )
}

export default TransactionTable
