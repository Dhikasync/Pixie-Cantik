import { useRef, useState } from 'react'
import { Info } from 'lucide-react'
import { copy } from '../../data/copy'
import { serviceIds, services } from '../../data/services'
import { timeSlots } from '../../data/timeSlots'
import { validateBooking } from '../../utils/bookingValidation'
import { todayLocal } from '../../utils/date'
import Button from '../ui/Button'
import FormField from '../ui/FormField'

const fieldOrder = ['customerName', 'phone', 'service', 'bookingDate', 'bookingTime', 'notes']

const emptyValues = {
  customerName: '',
  phone: '',
  service: '',
  bookingDate: '',
  bookingTime: '',
  notes: '',
}

const baseInput =
  'w-full rounded-md border bg-surface px-4 py-3 text-base text-text placeholder:text-text-muted focus-visible:border-text focus-visible:outline-text'

export default function Booking() {
  const { booking } = copy
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [minDate] = useState(() => todayLocal())
  const fieldRefs = useRef({})
  const successHeadingRef = useRef(null)

  const setField = (name, value) => {
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => {
      if (!previous[name]) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })
  }

  const describedBy = (name) => {
    const ids = []
    const field = booking.fields[name]
    if (field?.helper) ids.push(`${name}-helper`)
    if (errors[name]) ids.push(`${name}-error`)
    return ids.length ? ids.join(' ') : undefined
  }

  const inputClass = (name) =>
    `${baseInput} ${errors[name] ? 'border-error' : 'border-border-input'}`

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateBooking(values, {
      today: todayLocal(),
      serviceIds,
      timeSlots,
    })

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('invalid')
      const firstInvalid = fieldOrder.find((name) => nextErrors[name])
      requestAnimationFrame(() => fieldRefs.current[firstInvalid]?.focus())
      return
    }

    setValues(emptyValues)
    setErrors({})
    setStatus('success')
    requestAnimationFrame(() => successHeadingRef.current?.focus())
  }

  const handleReset = () => {
    setValues(emptyValues)
    setErrors({})
    setStatus('idle')
    requestAnimationFrame(() => fieldRefs.current.customerName?.focus())
  }

  return (
    <section id="booking" aria-labelledby="booking-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p
            lang="en"
            className="text-xs font-medium uppercase tracking-[0.2em] text-accent-dark"
          >
            {booking.eyebrow}
          </p>
          <h2 id="booking-heading" lang="en" className="mt-3 font-heading text-3xl md:text-4xl">
            {booking.heading}
          </h2>
          <p className="mt-4 text-text-muted">{booking.supporting}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <aside className="order-first rounded-xl border border-border-input bg-surface-soft p-6 lg:order-2">
            <div className="flex items-center gap-2">
              <Info size={18} aria-hidden="true" className="text-accent-dark" />
              <h3 className="font-heading text-xl">{booking.demo.title}</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              {booking.demo.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent-dark">
                    •
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          <div className="lg:order-1">
            {status === 'invalid' && (
              <p
                role="alert"
                className="mb-6 rounded-md border border-error bg-surface p-4 text-sm text-error"
              >
                {booking.messages.summary(Object.keys(errors).length)}
              </p>
            )}

            {status === 'success' ? (
              <div role="status" className="rounded-xl border border-success bg-surface p-8">
                <h3
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="font-heading text-2xl text-success"
                >
                  {booking.success.heading}
                </h3>
                <p className="mt-4 text-text-muted">{booking.success.body}</p>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleReset}
                  className="mt-6"
                >
                  {booking.reset}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-6">
                <FormField
                  id="customerName"
                  label={booking.fields.customerName.label}
                  error={errors.customerName && booking.messages[errors.customerName]}
                >
                  <input
                    ref={(element) => {
                      fieldRefs.current.customerName = element
                    }}
                    id="customerName"
                    name="customerName"
                    type="text"
                    autoComplete="name"
                    placeholder={booking.fields.customerName.placeholder}
                    value={values.customerName}
                    onChange={(event) => setField('customerName', event.target.value)}
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={describedBy('customerName')}
                    className={`${inputClass('customerName')}`}
                  />
                </FormField>

                <FormField
                  id="phone"
                  label={booking.fields.phone.label}
                  helper={booking.fields.phone.helper}
                  error={errors.phone && booking.messages[errors.phone]}
                >
                  <input
                    ref={(element) => {
                      fieldRefs.current.phone = element
                    }}
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder={booking.fields.phone.placeholder}
                    value={values.phone}
                    onChange={(event) => setField('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={describedBy('phone')}
                    className={`${inputClass('phone')}`}
                  />
                </FormField>

                <FormField
                  id="service"
                  label={booking.fields.service.label}
                  error={errors.service && booking.messages[errors.service]}
                >
                  <select
                    ref={(element) => {
                      fieldRefs.current.service = element
                    }}
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={(event) => setField('service', event.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={describedBy('service')}
                    className={`${inputClass('service')}`}
                  >
                    <option value="" disabled>
                      {booking.fields.service.placeholder}
                    </option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id} lang="en">
                        {service.name}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  id="bookingDate"
                  label={booking.fields.bookingDate.label}
                  helper={booking.fields.bookingDate.helper}
                  error={errors.bookingDate && booking.messages[errors.bookingDate]}
                >
                  <input
                    ref={(element) => {
                      fieldRefs.current.bookingDate = element
                    }}
                    id="bookingDate"
                    name="bookingDate"
                    type="date"
                    min={minDate}
                    value={values.bookingDate}
                    onChange={(event) => setField('bookingDate', event.target.value)}
                    aria-invalid={Boolean(errors.bookingDate)}
                    aria-describedby={describedBy('bookingDate')}
                    className={inputClass('bookingDate')}
                  />
                </FormField>

                <FormField
                  id="bookingTime"
                  label={booking.fields.bookingTime.label}
                  helper={booking.fields.bookingTime.helper}
                  error={errors.bookingTime && booking.messages[errors.bookingTime]}
                >
                  <select
                    ref={(element) => {
                      fieldRefs.current.bookingTime = element
                    }}
                    id="bookingTime"
                    name="bookingTime"
                    value={values.bookingTime}
                    onChange={(event) => setField('bookingTime', event.target.value)}
                    aria-invalid={Boolean(errors.bookingTime)}
                    aria-describedby={describedBy('bookingTime')}
                    className={inputClass('bookingTime')}
                  >
                    <option value="" disabled>
                      {booking.fields.bookingTime.placeholder}
                    </option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  id="notes"
                  label={booking.fields.notes.label}
                  error={errors.notes && booking.messages[errors.notes]}
                >
                  <textarea
                    ref={(element) => {
                      fieldRefs.current.notes = element
                    }}
                    id="notes"
                    name="notes"
                    rows={4}
                    placeholder={booking.fields.notes.placeholder}
                    value={values.notes}
                    onChange={(event) => setField('notes', event.target.value)}
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={describedBy('notes')}
                    className={`${inputClass('notes')}`}
                  />
                  <p className="text-xs text-text-muted">
                    {booking.notesCounter(values.notes.length)}
                  </p>
                </FormField>

                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full sm:w-auto">
                    {booking.submit}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
