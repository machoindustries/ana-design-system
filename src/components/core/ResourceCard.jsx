import { FiClock } from 'react-icons/fi'
import { formatNewsDate } from '../../data/newsData.js'
import { ImagePlaceholder } from './NewsCard'

/**
 * ResourceCard
 *
 * One Content Hub resource (article, guide, video, podcast) in a topic
 * section, a results grid or Related Resources: a thumbnail, the type, the
 * title, and the date and read time. The title link covers the card. Read
 * time is always written "N min read".
 *
 * Pass linkRef when the card is in a Load More list, so focus can move to
 * the first new card.
 *
 * Usage:
 *   <ResourceCard type="Article" title="What to Expect During Nursing Clinicals"
 *     date="2023-11-15" minutes={3} image={{ src, alt }} href="/content-hub/..." />
 */
export function ResourceCard({ type = 'Article', title, date, minutes, image, summary, href = '#resource', headingLevel = 3, linkRef }) {
  const Heading = `h${headingLevel}`
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-[var(--component-card-border)] bg-[var(--component-card-background)] shadow-ana">
      {image?.src
        ? <img alt={image.alt ?? ''} className="aspect-video w-full object-cover" loading="lazy" src={image.src} />
        : image ? <ImagePlaceholder alt={image.alt} className="aspect-video w-full" /> : null}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <span className="ds-tag w-fit">{type}</span>
        <Heading className="text-xl leading-[1.625rem] font-bold">
          <a className="text-[var(--color-text-primary)] no-underline after:absolute after:inset-0 hover:text-[var(--color-link-default)] hover:underline" href={href} ref={linkRef}>
            {title}
          </a>
        </Heading>
        {summary ? <p className="text-[var(--color-text-secondary)]">{summary}</p> : null}
        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm text-[var(--color-text-secondary)]">
          {date ? <time dateTime={date}>{formatNewsDate(date)}</time> : null}
          {minutes ? <span className="inline-flex items-center gap-1"><FiClock aria-hidden="true" />{minutes} min read</span> : null}
        </p>
      </div>
    </article>
  )
}

/**
 * TopicSection
 *
 * One topic on the Content Hub: heading, a one-line description, View all,
 * and three ResourceCards. View all names its topic for screen readers, since
 * the hub repeats it once per topic.
 */
export function TopicSection({ id, title, description, href, items, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  const headingId = `${id}-heading`
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[45rem]">
          <Heading className="text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] text-[var(--color-text-brand)]" id={headingId}>{title}</Heading>
          <p className="mt-2 text-lg text-[var(--color-text-secondary)]">{description}</p>
        </div>
        <a className="ds-button ds-button-secondary" href={href}>View all<span className="sr-only"> {title} resources</span></a>
      </div>
      <ResourceGrid headingLevel={headingLevel + 1} items={items} />
    </section>
  )
}

// Three columns on wide screens, each at least 17rem, so narrow containers drop to two, then one.
export function ResourceGrid({ items, headingLevel = 3 }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-6">
      {items.map(item => <ResourceCard headingLevel={headingLevel} key={item.id} {...item} />)}
    </div>
  )
}
