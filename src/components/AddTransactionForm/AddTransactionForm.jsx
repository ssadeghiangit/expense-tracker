import { useState, useContext } from 'react'
import TransactionContext from '../../context/TransactionContext'
import { getGregorianDateFromJalali } from '../../utils/jalaliDate'
import './AddTransactionForm.css'
import calendarIcon from '../../assets/Icons/Calendar.svg'

function validateField(name, value) {
  switch (name) {
    case 'date': {
      if (!value.trim()) {
        return 'وارد کردن تاریخ الزامی است.'
      }

      const gregorianDate = getGregorianDateFromJalali(value)

      if (!gregorianDate) {
        return 'تاریخ واردشده معتبر نیست.'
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
        return 'تاریخ تراکنش نمی‌تواند در آینده باشد.'
      }

      return ''
    }

    case 'amount':
      if (value.trim() === '') {
        return 'وارد کردن مبلغ الزامی است.'
      }

      if (!Number.isFinite(Number(value)) || Number(value) <= 0) {
        return 'مبلغ باید بیشتر از صفر باشد.'
      }

      return ''

    case 'type':
      if (value !== 'income' && value !== 'expense') {
        return 'نوع تراکنش را انتخاب کنید.'
      }

      return ''

    case 'description':
      if (!value.trim()) {
        return 'وارد کردن شرح الزامی است.'
      }

      return ''

    default:
      return ''
  }
}

function AddTransactionForm({ onSuccess, onCancel }) {
  const { dispatch } = useContext(TransactionContext)
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    type: 'expense',
    description: '',
  })

  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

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

    if (touched[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateField(name, newValue),
      }))
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target

    setTouched((prevTouched) => ({
      ...prevTouched,
      [name]: true,
    }))

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: validateField(name, value),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = {}

    Object.entries(formData).forEach(([name, value]) => {
      validationErrors[name] = validateField(name, value)
    })
    setErrors(validationErrors)

    setTouched({
      date: true,
      amount: true,
      type: true,
      description: true,
    })
    const hasErrors = Object.values(validationErrors).some(
      (error) => error !== '',
    )
    if (hasErrors) {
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
    <form className="add-transaction-form" onSubmit={handleSubmit} noValidate>
      <div className="form-fields">
        <div className="form-row">
          <div className="form-item">
            <div className="form-control date-control">
              <input
                id="date"
                name="date"
                aria-invalid={touched.date && errors.date ? 'true' : 'false'}
                aria-describedby={
                  touched.date && errors.date ? 'date-error' : undefined
                }
                className={
                  touched.date
                    ? errors.date
                      ? 'field-invalid'
                      : 'field-valid'
                    : ''
                }
                type="text"
                inputMode="numeric"
                maxLength={10}
                title="تاریخ را به شکل سال/ماه/روز وارد کنید"
                required
                value={formData.date}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.date && errors.date && (
                <span id="date-error" className="field-error">
                  {errors.date}
                </span>
              )}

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
                aria-invalid={
                  touched.amount && errors.amount ? 'true' : 'false'
                }
                aria-describedby={
                  touched.amount && errors.amount ? 'amount-error' : undefined
                }
                className={
                  touched.amount
                    ? errors.amount
                      ? 'field-invalid'
                      : 'field-valid'
                    : ''
                }
                type="number"
                min="1"
                required
                value={formData.amount}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.amount && errors.amount && (
                <span id="amount-error" className="field-error">
                  {errors.amount}
                </span>
              )}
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
                    onBlur={handleBlur}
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
                    onBlur={handleBlur}
                  />
                </label>
              </div>
              {touched.type && errors.type && (
                <span className="field-error">{errors.type}</span>
              )}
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
                aria-invalid={
                  touched.description && errors.description ? 'true' : 'false'
                }
                aria-describedby={
                  touched.description && errors.description
                    ? 'description-error'
                    : undefined
                }
                className={
                  touched.description
                    ? errors.description
                      ? 'field-invalid'
                      : 'field-valid'
                    : ''
                }
                type="text"
                required
                value={formData.description}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.description && errors.description && (
                <span id="description-error" className="field-error">
                  {errors.description}
                </span>
              )}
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
