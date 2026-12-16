import { FiImage } from 'react-icons/fi'
import { formatNewsDate, orgs } from '../../data/newsData.js'

/**
 * NewsCard
 *
 * One news release or statement in a feed, listing or related list.
 *
 * Sizes:
 *   featured  16:9 media, a 36px title (24px on phones) and the summary. One per page, as the lead story.
 *   standard  140px media, a 20px title and an optional summary. Grids of three or more.
 *   compact   no media; an 8px top rule in the org color. Beside a featured card, and in Related news.
 *
 * Media is the photo when there is one. Without one it is the org band: the
 * org color with the full organization name in white caps, so a grid never
 * shows logos as thumbnails. The title link covers the card. The summary is
 * its own CMS field of about 160 characters, never the body's first paragraph.
 *
 * Usage:
 *   <NewsCard size="standard" org="ancc" type="News release" date="2026-11-06"
 *     title="KU Leuven inaugurates..." summary="A four-year chair..." href="/news/..." />
 */

export function NewsOrgLabel({ org, full = false }) {
  const o = orgs[org]
  return <span className={`font-bold uppercase tracking-wider ${o.text}`}>{full ? o.name : o.short}</span>
}

// Organization · type · date. Inline, not a definition list: in a card the
// three short values read as one line.
export function NewsMeta({ org, type, date, dateStyle = 'long', className = '' }) {
  return (
    <p className={`flex flex-wrap gap-x-3 gap-y-1 text-sm leading-5 text-[var(--color-text-secondary)] ${className}`}>
      {org ? <NewsOrgLabel org={org} /> : null}
      {type ? <span>{type}</span> : null}
      {date ? <time dateTime={date}>{formatNewsDate(date, dateStyle)}</time> : null}
    </p>
  )
}

// A labelled placeholder for sample content whose photo isn't available yet.
// In production every image has a src.
export function ImagePlaceholder({ alt, className = '' }) {
  return (
    <div aria-label={alt} className={`flex items-center justify-center gap-2 bg-surface-info text-sm text-[var(--color-text-brand)] ${className}`} role="img">
      <FiImage aria-hidden="true" size={18} /> <span aria-hidden="true">{alt}</span>
    </div>
  )
}

function Media({ image, org, className }) {
  if (image?.src) return <img alt={image.alt ?? ''} className={`w-full object-cover ${className}`} loading="lazy" src={image.src} />
  if (image) return <ImagePlaceholder alt={image.alt} className={`w-full ${className}`} />
  return (
    <div className={`flex items-end px-6 py-4 ${orgs[org].bg} ${className}`}>
      <span className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-inverse)]">{orgs[org].name}</span>
    </div>
  )
}

export function NewsCard({ size = 'standard', org, type, date, title, summary, image, href = '#', headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  const featured = size === 'featured'
  const compact = size === 'compact'

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-[var(--component-card-border)] bg-[var(--component-card-background)] shadow-ana">
      {compact
        ? <div aria-hidden="true" className={`h-2 ${orgs[org].bg}`} />
        : <Media className={featured ? 'aspect-video' : 'h-[8.75rem]'} image={image} org={org} />}
      <div className={`flex flex-1 flex-col ${featured ? 'gap-3 p-6 sm:px-8 sm:pb-8 sm:pt-7' : 'gap-2.5 p-6'}`}>
        <NewsMeta date={date} org={org} type={type} />
        <Heading className={featured
          ? 'text-[length:var(--type-h4-size)] leading-[var(--type-h4-line-height)] font-bold md:text-[length:var(--type-h2-size)] md:leading-[var(--type-h2-line-height)]'
          : 'text-xl leading-[1.625rem] font-bold'}>
          <a
            className={`no-underline after:absolute after:inset-0 hover:underline ${featured ? 'text-[var(--color-text-brand)]' : 'text-[var(--color-text-primary)] hover:text-[var(--color-link-default)]'}`}
            href={href}
          >
            {title}
          </a>
        </Heading>
        {summary ? <p className={featured ? 'text-lg' : 'text-[var(--color-text-secondary)]'}>{summary}</p> : null}
      </div>
    </article>
  )
}
