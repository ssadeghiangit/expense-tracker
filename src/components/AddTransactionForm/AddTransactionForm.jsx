import { useState, useContext } from 'react'
import TransactionContext from '../../context/TransactionContext'
import { getGregorianDateFromJalali } from '../../utils/jalaliDate'
import './AddTransactionForm.css'
import calendarIcon from '../../assets/Icons/Calendar.svg'

function AddTransactionForm({ onSuccess, onCancel }) {
  const { dispatch } = useContext(TransactionContext)
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    type: 'expense',
    description: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    let newValue = value

    if (name === 'date') {
      newValue = ''
      let digitCount = 0
      let slashCount = 0

      for (const char of value) {
        const isDigit = '0123456789۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'.includes(char)

        if (isDigit && digitCount < 8) {
          newValue += char
          digitCount++
        } else if (char === '/' && slashCount < 2) {
          newValue += char
          slashCount++
        }
      }
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: newValue,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const gregorianDate = getGregorianDateFromJalali(formData.date)

    if (!gregorianDate) {
      alert('تاریخ واردشده معتبر نیست.')
      return
    }

    const today = new Date()

    const isFutureDate =
      gregorianDate.getFullYear() > today.getFullYear() ||
      (gregorianDate.getFullYear() === today.getFullYear() &&
        gregorianDate.getMonth() > today.getMonth()) ||
      (gregorianDate.getFullYear() === today.getFullYear() &&
        gregorianDate.getMonth() === today.getMonth() &&
        gregorianDate.getDate() > today.getDate())

    if (isFutureDate) {
      alert('تاریخ تراکنش نمی‌تواند در آینده باشد.')
      return
    }

    dispatch({
      type: 'ADD_TRANSACTION',
      payload: {
        ...formData,
        amount: Number(formData.amount),
        id: Date.now(),
      },
    })
    onSuccess()
  }

  return (
    <form className="add-transaction-form" onSubmit={handleSubmit}>
      <div className="form-fields">
        <div className="form-row">
          <div className="form-item">
            <div className="form-control date-control">
              <input
                id="date"
                name="date"
                type="text"
                inputMode="numeric"
                maxLength={10}
                title="تاریخ را به شکل سال/ماه/روز وارد کنید"
                required
                value={formData.date}
                onChange={handleChange}
              />

              <img src={calendarIcon} alt="" className="calendar-icon" />
            </div>

            <label className="form-label" htmlFor="date">
              تاریخ
            </label>
          </div>
        </div>

        <div className="form-row">
          <div className="form-item">
            <div className="form-control">
              <input
                id="amount"
                name="amount"
                type="number"
                min="1"
                required
                value={formData.amount}
                onChange={handleChange}
              />
            </div>

            <label className="form-label" htmlFor="amount">
              مبلغ (تومان)
            </label>
          </div>
        </div>

        <div className="form-row form-row--type">
          <div className="form-item">
            <div className="form-control transaction-type-control">
              <div className="transaction-type-options">
                <label className="radio-option">
                  <span>هزینه</span>
                  <span className="radio-circle">
                    <span className="radio-dot" />
                  </span>
                  <input
                    type="radio"
                    name="type"
                    value="expense"
                    checked={formData.type === 'expense'}
                    onChange={handleChange}
                  />
                </label>

                <label className="radio-option">
                  <span>درآمد</span>
                  <span className="radio-circle">
                    <span className="radio-dot" />
                  </span>
                  <input
                    type="radio"
                    name="type"
                    value="income"
                    checked={formData.type === 'income'}
                    onChange={handleChange}
                  />
                </label>
              </div>
            </div>

            <span className="form-label">نوع تراکنش</span>
          </div>
        </div>

        <div className="form-row">
          <div className="form-item">
            <div className="form-control">
              <input
                id="description"
                name="description"
                type="text"
                required
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <label className="form-label" htmlFor="description">
              شرح
            </label>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button className="submit-button" type="submit">
          ثبت
        </button>

        <button className="cancel-button" type="button" onClick={onCancel}>
          انصراف
        </button>
      </div>
    </form>
  )
}

export default AddTransactionForm
