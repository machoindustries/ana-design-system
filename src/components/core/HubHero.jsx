import { useId, useState } from 'react'
import { FiMenu, FiSearch } from 'react-icons/fi'
import { ImagePlaceholder } from './NewsCard'

// Section headings on Content Hub pages: 36px (30px on phones), Nurses Green.
// Large text only; see --component-hub-heading in tokens.css.
export const hubHeadingClass = 'text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] font-bold text-[var(--component-hub-heading)] md:text-[length:var(--type-h2-size)] md:leading-[var(--type-h2-line-height)]'

/**
 * HubBar
 *
 * The Content Hub's own bar under the site header: the hub's name, linking to
 * the hub, and Search and Topics buttons. Each button opens a panel below the
 * bar (aria-expanded); opening one closes the other. Search is a GET form, so
 * it works without JavaScript once the panel is open.
 */
export function HubBar({ name = 'ANA Nursing Resources Hub', href, searchAction, topics }) {
  const [open, setOpen] = useState(null)
  const searchId = useId()
  const topicsId = useId()
  const toggle = panel => setOpen(current => current === panel ? null : panel)
  const button = 'inline-flex min-h-11 items-center gap-2 rounded-button border border-[var(--color-border-default)] bg-white px-4 text-sm font-semibold text-[var(--color-text-brand)] hover:bg-[var(--color-background-info)]'
  return (
    <div className="border-b border-[var(--color-border-default)] bg-surface-soft">
      <div className="ds-container flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
        <a className="text-lg font-bold text-[var(--color-text-brand)] no-underline visited:text-[var(--color-text-brand)] hover:underline" href={href}>{name}</a>
        <div className="flex gap-2">
          <button aria-controls={searchId} aria-expanded={open === 'search'} className={button} onClick={() => toggle('search')} type="button"><FiSearch aria-hidden="true" />Search</button>
          <button aria-controls={topicsId} aria-expanded={open === 'topics'} className={button} onClick={() => toggle('topics')} type="button"><FiMenu aria-hidden="true" />Topics</button>
        </div>
      </div>
      <div className={open === 'search' ? 'border-t border-[var(--color-border-default)] bg-white' : 'hidden'} id={searchId}>
        <form action={searchAction} className="ds-container flex flex-col gap-2 py-5" method="get" role="search">
          <label className="text-sm font-semibold" htmlFor={`${searchId}-q`}>Search the hub</label>
          <div className="flex max-w-[40rem] gap-2">
            <input className="ds-field min-w-0 flex-1" id={`${searchId}-q`} name="q" type="search" />
            <button className="ds-button ds-button-primary" type="submit">Search</button>
          </div>
        </form>
      </div>
      <nav aria-label="Hub topics" className={open === 'topics' ? 'border-t border-[var(--color-border-default)] bg-white' : 'hidden'} id={topicsId}>
        <ul className="ds-container grid gap-1 py-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map(topic => (
            <li key={topic.title}><a className="flex min-h-11 items-center font-semibold" href={topic.href}>{topic.title}</a></li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

/**
 * HubHero
 *
 * The opener for the Content Hub and its topic pages, as on NursingWorld: a
 * contained card with rounded corners, the H1 and description in white on
 * navy at the top left, and the image filling the right half (square on wide
 * screens, so the card is about twice as wide as it is tall). On phones the
 * image goes below the text at 16:9.
 */
export function HubHero({ title, description, image, children }) {
  return (
    <div className="ds-container pt-8 md:pt-10">
      <section className="grid overflow-hidden rounded-[var(--radius-lg)] bg-surface-dark shadow-ana lg:grid-cols-2">
        <div className="flex flex-col gap-4 p-6 text-[var(--color-text-inverse)] sm:p-10">
          <h1 className="text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] font-bold text-[var(--color-text-inverse)] md:text-[length:var(--type-h2-size)] md:leading-[var(--type-h2-line-height)]">{title}</h1>
          {description ? <p className="max-w-[36rem] text-lg leading-7">{description}</p> : null}
          {children}
        </div>
        {image?.src
          ? <img alt={image.alt ?? ''} className="aspect-video h-full w-full object-cover lg:aspect-square" src={image.src} />
          : <ImagePlaceholder alt={image?.alt ?? 'Hero image'} className="aspect-video h-full w-full lg:aspect-square" />}
      </section>
    </div>
  )
}

/**
 * ImageTextSplit
 *
 * An image beside a heading, a line or two of copy and one action, on the
 * page background: the Healthy Nurse, Healthy Nation promo on Content Hub
 * pages. Image first (left on wide screens); stacked on phones. Promoted from
 * the Image / text split on the Media page. `inset` drops the page container
 * and padding, for a promo inside an article column.
 */
export function ImageTextSplit({ title, children, image, action, headingLevel = 2, inset = false }) {
  const Heading = `h${headingLevel}`
  // inset: inside an article column, without the page container and padding.
  return (
    <section aria-label={title} className={`grid items-center gap-8 lg:grid-cols-2 ${inset ? 'lg:gap-8' : 'ds-container py-14 lg:gap-12'}`}>
      {image?.src
        ? <img alt={image.alt ?? ''} className="aspect-[4/3] w-full rounded-card object-cover" src={image.src} />
        : <ImagePlaceholder alt={image?.alt ?? 'Promo image'} className="aspect-[4/3] w-full rounded-card" />}
      <div className="flex flex-col items-start gap-4">
        <Heading className={hubHeadingClass}>{title}</Heading>
        {children ? <p className="text-lg">{children}</p> : null}
        {action ? <a className="ds-button ds-button-primary" href={action.href}>{action.label}</a> : null}
      </div>
    </section>
  )
}
