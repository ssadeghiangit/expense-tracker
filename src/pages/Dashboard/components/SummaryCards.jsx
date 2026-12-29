import { formatCurrency } from '../../../utils/dashboardUtils'
import './SummaryCards.css'
function SummaryCards({ totalIncome, totalExpenses, balance }) {
    return (
        <div className="summary-cards">
            <div className="income-card">
                <h3>مجموع درآمد</h3>
                <p>{formatCurrency(totalIncome)} تومان</p>
            </div>
            <div className="expenses-card">
                <h3>مجموع هزینه</h3>
                <p>{formatCurrency(totalExpenses)} تومان</p>
            </div>
            <div className="balance-card">
                <h3>موجودی کل</h3>
                <p>{formatCurrency(balance)} تومان</p>

            </div>
        </div>
    )
}

export default SummaryCards