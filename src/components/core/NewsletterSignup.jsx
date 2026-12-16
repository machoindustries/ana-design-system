import { useId, useState } from 'react'

/**
 * NewsletterSignup
 *
 * A navy panel with a heading, one line of copy, a labelled email field and
 * Subscribe. Used in Newsroom Landing B's rail. The visible label stays above
 * the field; the field never relies on a placeholder. In this kit the form
 * sends nothing; in production it posts to the email platform.
 */
export function NewsletterSignup({ heading = 'Get releases by email', children, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  const fieldId = useId()
  const [sent, setSent] = useState(false)
  return (
    <form
      className="flex flex-col gap-3 rounded-card bg-surface-dark p-6 text-[var(--color-text-inverse)]"
      onSubmit={event => { event.preventDefault(); setSent(true) }}
    >
      <Heading className="text-xl leading-[1.625rem] font-bold text-[var(--color-text-inverse)]">{heading}</Heading>
      {children ? <p className="text-base leading-6">{children}</p> : null}
      <label className="text-sm font-semibold" htmlFor={fieldId}>Email address</label>
      <input autoComplete="email" className="ds-field" id={fieldId} required type="email" />
      <button className="ds-button bg-white text-[var(--color-text-brand)] hover:bg-[var(--color-background-info)]" type="submit">Subscribe</button>
      <p aria-live="polite" className="text-sm">{sent ? 'Thanks. This is a sample form, so nothing was sent.' : ''}</p>
    </form>
  )
}
