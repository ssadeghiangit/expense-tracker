const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

function normalizeDigits(value) {
  let result = ''

  for (const char of value) {
    const persianIndex = persianDigits.indexOf(char)
    const arabicIndex = arabicDigits.indexOf(char)

    if (persianIndex !== -1) {
      result += persianIndex
    } else if (arabicIndex !== -1) {
      result += arabicIndex
    } else {
      result += char
    }
  }

  return result
}

function getJalaliParts(date) {
  const formatter = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  })

  const parts = formatter.formatToParts(date)

  return {
    year: Number(parts.find((part) => part.type === 'year').value),
    month: Number(parts.find((part) => part.type === 'month').value),
    day: Number(parts.find((part) => part.type === 'day').value),
  }
}

export function getGregorianDateFromJalali(value) {
  const normalizedDate = normalizeDigits(value)
  const dateParts = normalizedDate.split('/')

  if (dateParts.length !== 3) return null

  const [yearText, monthText, dayText] = dateParts

  if (yearText.length !== 4 || monthText.length !== 2 || dayText.length !== 2) {
    return null
  }

  const isNumeric = (text) => {
    for (const char of text) {
      if (char < '0' || char > '9') return false
    }

    return true
  }

  if (!isNumeric(yearText) || !isNumeric(monthText) || !isNumeric(dayText)) {
    return null
  }

  const year = Number(yearText)
  const month = Number(monthText)
  const day = Number(dayText)

  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null
  }

  // جست‌وجوی تاریخ میلادی متناظر در محدوده سال شمسی
  const startDate = new Date(year + 621, 2, 1, 12)
  const endDate = new Date(year + 622, 3, 1, 12)

  for (
    const candidate = new Date(startDate);
    candidate < endDate;
    candidate.setDate(candidate.getDate() + 1)
  ) {
    const jalaliDate = getJalaliParts(candidate)

    if (
      jalaliDate.year === year &&
      jalaliDate.month === month &&
      jalaliDate.day === day
    ) {
      return new Date(candidate)
    }
  }

  return null
}

export function isFutureJalaliDate(value) {
  const gregorianDate = getGregorianDateFromJalali(value)

  if (!gregorianDate) {
    return false
  }

  const transactionDate = new Date(
    gregorianDate.getFullYear(),
    gregorianDate.getMonth(),
    gregorianDate.getDate(),
  )

  const today = new Date()

  const todayDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  )

  return transactionDate > todayDate
}
