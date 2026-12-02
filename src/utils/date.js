/** Format a Date using local calendar parts, never a UTC timestamp. */
export function toLocalDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Today's local calendar date as YYYY-MM-DD. Compute at submit time. */
export function todayLocal() {
  return toLocalDateString(new Date())
}
