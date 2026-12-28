import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
} from 'recharts'
import { formatCurrency } from '../../../utils/dashboardUtils'

import './MonthlyChart.css'

function MonthlyChart({ data }) {
    return (
        <div className='monthly-chart'>
            <h2 className='monthly-chart-title'>
                مقایسه درآمد و هزینه
            </h2>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                        dataKey="month"
                        tickFormatter={(value) =>
                            value.replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit])
                        }
                    />
                    <YAxis tick={{ dx: -58 }}
                        tickFormatter={formatCurrency} />
                    <Tooltip
                        labelFormatter={(value) => {
                            return `ماه: ${value.toString().replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit])}`
                        }}
                    />
                    <Legend
                        formatter={(value) => (
                            <span style={{ marginInlineStart: '8px' }}>{value}</span>
                        )}
                    />

                    <Bar dataKey="income" fill="#3EBD93" name="درآمد" />
                    <Bar dataKey="expense" fill="#EF4E4E" name="هزینه" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default MonthlyChart