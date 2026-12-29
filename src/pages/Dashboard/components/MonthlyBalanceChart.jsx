import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts'
import { formatCurrency } from '../../../utils/dashboardUtils'
import './MonthlyBalanceChart.css'

function MonthlyBalanceChart({ data }) {
  if (data.length === 0) {
    return (
      <div className="monthly-balance-chart">
        <h2 className="monthly-balance-chart-title">تراز ماهانه</h2>
        <p className="empty-chart-message">
          هنوز تراکنشی برای نمایش وجود ندارد
        </p>
      </div>
    )
  }
  return (
    <div className="monthly-balance-chart">
      <h2 className="monthly-balance-chart-title">تراز ماهانه</h2>
      <div className="balance-chart-legend">
        <div className="legend-item">
          <span className="legend-color positive"></span>
          <span>تراز مثبت یا صفر</span>
        </div>

        <div className="legend-item">
          <span className="legend-color negative"></span>
          <span>تراز منفی</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="month"
            tickFormatter={(value) =>
              value.replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit])
            }
          />

          <YAxis tick={{ dx: -58 }} tickFormatter={formatCurrency} />

          <Tooltip
            labelFormatter={(value) =>
              `ماه: ${value.toString().replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit])}`
            }
            formatter={(value) => [`${formatCurrency(value)} تومان`, 'تراز']}
          />

          <Bar dataKey="balance" name="تراز">
            {data.map((entry) => (
              <Cell
                key={entry.month}
                fill={entry.balance >= 0 ? '#3EBD93' : '#EF4E4E'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
export default MonthlyBalanceChart
