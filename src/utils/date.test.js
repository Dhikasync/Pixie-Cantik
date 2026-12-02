import { describe, expect, it } from 'vitest'
import { toLocalDateString } from './date'

describe('toLocalDateString', () => {
  it('uses local date parts when the UTC date is the previous day', () => {
    // 2026-12-02T18:30:00Z is already 2026-12-03 01:30 in Asia/Jakarta.
    expect(toLocalDateString(new Date('2026-12-02T18:30:00Z'))).toBe('2026-12-03')
  })

  it('pads month and day', () => {
    expect(toLocalDateString(new Date(2026, 0, 2))).toBe('2026-01-02')
  })
})
