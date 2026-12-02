import { describe, expect, it } from 'vitest'
import { NOTES_MAX_LENGTH, validateBooking } from './bookingValidation'
import { serviceIds } from '../data/services'
import { timeSlots } from '../data/timeSlots'

const today = '2026-12-02'

const validValues = {
  customerName: 'Nama Contoh',
  phone: '0812 3456 7890',
  service: serviceIds[0],
  bookingDate: today,
  bookingTime: timeSlots[0],
  notes: '',
}

const context = { today, serviceIds, timeSlots }

const validate = (overrides = {}) => validateBooking({ ...validValues, ...overrides }, context)

describe('validateBooking', () => {
  it('accepts a fully valid form', () => {
    expect(validate()).toEqual({})
  })

  it('rejects empty or whitespace-only name', () => {
    expect(validate({ customerName: '' }).customerName).toBe('name.required')
    expect(validate({ customerName: '   ' }).customerName).toBe('name.required')
  })
})

describe('phone validation', () => {
  const valid = [
    '0812 3456 7890',
    '0812-3456-7890',
    '(0812) 3456 7890',
    '0851234567',
    '0812345678901',
    '+62 812 3456 7890',
    '+6281234567890',
    '6281234567890',
  ]
  const invalid = [
    '+62081234567890',
    '62081234567890',
    '0812345',
    '08123456789012',
    '021 5551 2345',
    '0812-ABC-7890',
    '+0812 3456 7890',
    '812345678901',
    '0812.3456.7890',
    '   ',
  ]

  it.each(valid)('accepts %s', (phone) => {
    expect(validate({ phone }).phone).toBeUndefined()
  })

  it.each(invalid)('rejects %s', (phone) => {
    expect(validate({ phone }).phone).toBeDefined()
  })

  it.each([
    ['+62081234567890', 'phone.extraZero'],
    ['62081234567890', 'phone.extraZero'],
    ['   ', 'phone.required'],
  ])('returns %s for %s', (phone, expected) => {
    expect(validate({ phone }).phone).toBe(expected)
  })
})

describe('date validation', () => {
  it('rejects yesterday', () => {
    expect(validate({ bookingDate: '2026-12-01' }).bookingDate).toBe('date.past')
  })

  it.each(['2026-12-02', '2026-12-03'])('accepts %s', (bookingDate) => {
    expect(validate({ bookingDate }).bookingDate).toBeUndefined()
  })

  it.each(['', 'not-a-date', '2026-1-2'])('rejects malformed date %s', (bookingDate) => {
    expect(validate({ bookingDate }).bookingDate).toBe('date.required')
  })
})

describe('time validation', () => {
  it.each(timeSlots)('accepts slot %s', (bookingTime) => {
    expect(validate({ bookingTime }).bookingTime).toBeUndefined()
  })

  it.each(['', '08:00', '19:30', '20:00'])('rejects %s', (bookingTime) => {
    expect(validate({ bookingTime }).bookingTime).toBe('time.required')
  })
})

describe('service validation', () => {
  it.each(serviceIds)('accepts service %s', (service) => {
    expect(validate({ service }).service).toBeUndefined()
  })

  it.each(['', 'unknown-service'])('rejects %s', (service) => {
    expect(validate({ service }).service).toBe('service.required')
  })
})

describe('notes validation', () => {
  it('accepts 300 characters', () => {
    expect(validate({ notes: 'a'.repeat(NOTES_MAX_LENGTH) }).notes).toBeUndefined()
  })

  it('rejects 301 characters', () => {
    expect(validate({ notes: 'a'.repeat(NOTES_MAX_LENGTH + 1) }).notes).toBe('notes.tooLong')
  })
})
