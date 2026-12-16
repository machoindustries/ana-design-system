import { useState } from 'react'
import { FiLink, FiLinkedin, FiMail, FiPrinter } from 'react-icons/fi'

/**
 * ShareRow
 *
 * Copy link, LinkedIn, Email and Print, as pills at least 44px tall. Copy
 * link and Print are buttons (they act on the page); LinkedIn and Email are
 * links. After copying, the button reads "Link copied" and a live region
 * announces it. Sits in the article's Page Header, beside the date.
 *
 * Usage:
 *   <ShareRow title="KU Leuven inaugurates ..." />
 */

// Shape only; pillColors is the default (white) color set. Keep them apart so
// a variant such as FilterChips' current chip can swap the colors cleanly.
export const pillBase = 'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold no-underline'
export const pillColors = 'border-[var(--color-border-default)] bg-white text-[var(--color-text-brand)] hover:bg-[var(--color-background-info)] hover:text-[var(--color-text-brand)]'
export const pillClass = `${pillBase} ${pillColors}`

export function ShareRow({ title, url }) {
  const [copied, setCopied] = useState(false)
  const pageUrl = url ?? (typeof window === 'undefined' ? '' : window.location.href)
  const encoded = encodeURIComponent(pageUrl)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 3000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div>
      <ul aria-label="Share" className="flex flex-wrap gap-2">
        <li><button className={pillClass} onClick={copy} type="button"><FiLink aria-hidden="true" />{copied ? 'Link copied' : 'Copy link'}</button></li>
        <li><a className={pillClass} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}><FiLinkedin aria-hidden="true" />LinkedIn</a></li>
        <li><a className={pillClass} href={`mailto:?subject=${encodeURIComponent(title)}&body=${encoded}`}><FiMail aria-hidden="true" />Email</a></li>
        <li><button className={pillClass} onClick={() => window.print()} type="button"><FiPrinter aria-hidden="true" />Print</button></li>
      </ul>
      <p aria-live="polite" className="sr-only">{copied ? 'Link copied to the clipboard' : ''}</p>
    </div>
  )
}
