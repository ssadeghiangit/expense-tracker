import { getGregorianDateFromJalali, isFutureJalaliDate } from './jalaliDate'

export function validateField(name, value) {
  switch (name) {
    case 'date': {
      if (!value.trim()) {
        return 'وارد کردن تاریخ الزامی است'
      }

      if (!getGregorianDateFromJalali(value)) {
        return 'تاریخ واردشده معتبر نیست'
      }

      if (isFutureJalaliDate(value)) {
        return 'تاریخ تراکنش نمی‌تواند در آینده باشد'
      }

      return ''
    }

    case 'amount':
      if (value.trim() === '') {
        return 'وارد کردن مبلغ الزامی است'
      }

      if (!Number.isFinite(Number(value)) || Number(value) <= 0) {
        return 'مبلغ باید بیشتر از صفر باشد'
      }

      return ''

    case 'type':
      if (value !== 'income' && value !== 'expense') {
        return 'نوع تراکنش را انتخاب کنید'
      }

      return ''

    case 'description':
      if (!value.trim()) {
        return 'وارد کردن شرح الزامی است'
      }

      return ''

    default:
      return ''
  }
}
