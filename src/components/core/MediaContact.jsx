import { FiUser } from 'react-icons/fi'

/**
 * MediaContact
 *
 * A Speaker / Person Card variant for the newsroom's press contact. Fed from
 * one shared CMS item, so a change of contact updates every release.
 *
 * Variants:
 *   band     white card on the dark media resources band (Newsroom Landing A): large photo beside the text
 *   rail     stacked, green top rule, CTA filling the width (Newsroom Landing B's right rail)
 *   article  one row with a green top rule and a CTA on the right (end of a News Article)
 *
 * Usage:
 *   <MediaContact contact={mediaContact} photo variant="article"
 *     cta={<Button variant="secondary" href="/news">Back to newsroom</Button>} />
 */

function Photo({ photo, size }) {
  if (!photo) return null
  return photo.src
    ? <img alt="" className={`${size} shrink-0 rounded-full object-cover`} src={photo.src} />
    : (
      <div aria-hidden="true" className={`${size} flex shrink-0 items-center justify-center rounded-full bg-surface-muted text-[var(--color-text-brand)]`}>
        <FiUser size={28} />
      </div>
    )
}

function ContactLinks({ contact, separator }) {
  return (
    <>
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      {separator}
      <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
    </>
  )
}

export function MediaContact({ contact, photo, cta, variant = 'article', label = 'Media contact' }) {
  const ruled = variant !== 'band' ? 'border-t-4 border-t-[var(--color-background-brand)]' : ''
  const card = `rounded-card border border-[var(--component-card-border)] bg-[var(--component-card-background)] p-6 text-[var(--color-text-primary)] shadow-ana ${ruled}`

  if (variant === 'rail') {
    return (
      <div className={`flex flex-col gap-3 ${card}`}>
        <p className="ds-eyebrow">{label}</p>
        <div className="flex items-center gap-4">
          <Photo photo={photo} size="h-16 w-16" />
          <div>
            <p className="text-lg font-bold leading-6 text-[var(--color-text-brand)]">{contact.name}</p>
            <p className="text-sm leading-5 text-[var(--color-text-secondary)]">{contact.title}</p>
          </div>
        </div>
        <p className="flex flex-col"><ContactLinks contact={contact} /></p>
        {cta ? <div className="flex flex-col">{cta}</div> : null}
      </div>
    )
  }

  const large = variant === 'band'
  return (
    <div className={`flex flex-wrap items-center gap-5 ${card}`}>
      <Photo photo={photo} size={large ? 'h-[5.5rem] w-[5.5rem]' : 'h-[4.5rem] w-[4.5rem]'} />
      <div className="min-w-0 flex-[1_1_15rem]">
        <p className="ds-eyebrow">{label}</p>
        <p className={`font-bold text-[var(--color-text-brand)] ${large ? 'text-xl' : 'text-lg'}`}>{contact.name}</p>
        {large ? (
          <>
            <p className="text-[var(--color-text-secondary)]">{contact.title}</p>
            <p className="mt-1"><ContactLinks contact={contact} separator=" · " /></p>
          </>
        ) : (
          <p className="text-[var(--color-text-secondary)]">{contact.title} · <ContactLinks contact={contact} separator=" · " /></p>
        )}
      </div>
      {cta}
    </div>
  )
}
