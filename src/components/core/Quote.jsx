import { FaQuoteLeft } from 'react-icons/fa'
import { FiUser } from 'react-icons/fi'

/**
 * Quote
 *
 * A static quote with attribution, in <figure>, <blockquote> and <figcaption>.
 *
 * Variants:
 *   card  muted panel, for testimonials on landing and campaign pages. Place
 *         two or three side by side in a grid instead of rotating them.
 *   pull  inside an article body: a 4px Nurses Green rule above, a green quote
 *         mark and 26px navy text. One per release, for the key statement;
 *         the remaining quotes stay inline in the body copy.
 *
 * The quote mark and rule are decorative; the text carries the meaning.
 */
export function Quote({ text, name, role, photo = false, variant = 'card' }) {
  if (variant === 'pull') {
    return (
      <figure className="my-4 flex flex-col gap-4 border-t-4 border-t-[var(--color-background-brand)] py-8">
        <FaQuoteLeft aria-hidden="true" className="text-[var(--color-background-brand)]" size={32} />
        <blockquote className="text-[1.625rem] leading-9 font-semibold text-[var(--color-text-brand)]">
          <p className="leading-9">{text}</p>
        </blockquote>
        <figcaption className="text-base leading-6">
          <strong>{name}</strong>
          {role ? <span className="block text-[var(--color-text-secondary)]">{role}</span> : null}
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className="flex flex-col rounded-card bg-surface-muted p-5 sm:p-6">
      <FaQuoteLeft aria-hidden="true" className="text-[var(--color-text-eyebrow)]" size={28} />
      <blockquote className="mt-4 flex-1 text-xl text-[var(--color-text-primary)]">
        <p className="leading-8">{text}</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        {photo ? (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-text-brand)]"><FiUser aria-hidden="true" size={24} /></div>
        ) : null}
        <div>
          <p className="font-semibold leading-6">{name}</p>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{role}</p>
        </div>
      </figcaption>
    </figure>
  )
}
