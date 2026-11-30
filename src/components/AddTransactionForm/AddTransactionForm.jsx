import { useState } from "react";
import './AddTransactionForm.css'

function AddTransactionForm({ onAddTransaction }) {
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    type: 'expense',
    description: '',
  })

  function handleSubmit(event) {
  event.preventDefault()
  onAddTransaction(formData)

}

 return (
  <form className="add-transaction-form" onSubmit={handleSubmit}>
    <label htmlFor="date">تاریخ</label>
    <input
      id="date"
      type="text"
      required
      value={formData.date}
      onChange={(event) =>
        setFormData({ ...formData, date: event.target.value })
      }
    />
    <label htmlFor="amount">مبلغ</label>
    <input
     id="amount"
     type="number"
     required
     min='1'
     value={formData.amount}
    onChange={(event) =>
    setFormData({ ...formData, amount: event.target.value })
  }
/>
<label htmlFor="type">نوع تراکنش</label>
<select
  id="type"
  value={formData.type}
  onChange={(event) =>
    setFormData({ ...formData, type: event.target.value })
  }
>
  <option value="expense">هزینه</option>
  <option value="income">درآمد</option>
</select>

<label htmlFor="description">توضیحات</label>
<textarea
  id="description"
  required
  value={formData.description}
  onChange={(event) =>
    setFormData({ ...formData, description: event.target.value })
  }
/>
<button type="submit">ثبت تراکنش</button>

  </form>
)
}

export default AddTransactionForm