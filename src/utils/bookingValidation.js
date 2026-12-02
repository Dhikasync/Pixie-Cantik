export const NOTES_MAX_LENGTH = 300

/**
 * Validate a phone number against the canonical rules in 01 §9.
 * @param {string} value
 * @returns {'phone.required' | 'phone.invalid' | 'phone.extraZero' | null}
 */
export function validatePhone(value) {
  const trimmed = (value ?? '').trim()
  if (!trimmed) return 'phone.required'

  const cleaned = trimmed.replace(/[\s\-()]/g, '')
  if (!/^\+?\d+$/.test(cleaned)) return 'phone.invalid'

  let prefix
  let national
  if (cleaned.startsWith('+62')) {
    prefix = '+62'
    national = cleaned.slice(3)
  } else if (cleaned.startsWith('62')) {
    prefix = '62'
    national = cleaned.slice(2)
  } else if (cleaned.startsWith('0')) {
    prefix = '0'
    national = cleaned.slice(1)
  } else {
    return 'phone.invalid'
  }

  if (prefix !== '0' && national.startsWith('0')) return 'phone.extraZero'
  if (!national.startsWith('8')) return 'phone.invalid'
  if (!/^\d{9,12}$/.test(national)) return 'phone.invalid'

  return null
}

/**
 * Pure booking validator. Returns a map of field name -> message key.
 * @param {object} values
 * @param {{ today: string, serviceIds: string[], timeSlots: string[] }} context
 */
export function validateBooking(values, context) {
  const errors = {}

  if (!values.customerName || !values.customerName.trim()) {
    errors.customerName = 'name.required'
  }

  const phoneError = validatePhone(values.phone)
  if (phoneError) errors.phone = phoneError

  if (!context.serviceIds.includes(values.service)) {
    errors.service = 'service.required'
  }

  const bookingDate = values.bookingDate ?? ''
  if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
    errors.bookingDate = 'date.required'
  } else if (bookingDate < context.today) {
    errors.bookingDate = 'date.past'
  }

  if (!context.timeSlots.includes(values.bookingTime)) {
    errors.bookingTime = 'time.required'
  }

  if ((values.notes ?? '').trim().length > NOTES_MAX_LENGTH) {
    errors.notes = 'notes.tooLong'
  }

  return errors
}
