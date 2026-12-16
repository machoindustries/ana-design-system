import { FiDownload } from 'react-icons/fi'

// Parts shared by the newsroom example pages. Candidates for core if another
// template needs them.

// Marks where a template's optional bottom container zone sits, so the
// examples read as templates. Campaign and promo blocks go here.
export function ContainerZone({ label = 'Bottom container zone' }) {
  return (
    <div className="ds-container py-10">
      <p className="rounded-card border-2 border-dashed border-[var(--color-border-default)] p-6 text-center text-sm text-[var(--color-text-secondary)]">
        {label}: optional campaign, promo or membership blocks.
      </p>
    </div>
  )
}

// Download Card, as on the Content components page, in the newsroom's
// stacked layout: file type and size, title, description, action.
export function DownloadTile({ title, type, size, description, action }) {
  return (
    <div className="flex flex-col gap-2 rounded-card border border-[var(--component-card-border)] bg-[var(--component-card-background)] p-6 text-[var(--color-text-primary)] shadow-ana">
      <p className="ds-eyebrow">{type} · {size}</p>
      <p className="text-xl font-bold text-[var(--color-text-brand)]">{title}</p>
      <p className="flex-1 text-[var(--color-text-secondary)]">{description}</p>
      <a className="inline-flex min-h-11 items-center gap-2 font-semibold" href="#download">
        <FiDownload aria-hidden="true" />{action}<span className="sr-only"> ({type}, {size})</span>
      </a>
    </div>
  )
}

// The compact downloads list in Landing B's rail.
export function DownloadList({ items, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  return (
    <div className="flex flex-col gap-3 rounded-card border border-[var(--component-card-border)] bg-[var(--component-card-background)] p-6 shadow-ana">
      <Heading className="text-xl leading-[1.625rem] font-bold text-[var(--color-text-brand)]">Downloads</Heading>
      <ul>
        {items.map(item => (
          <li className="border-b border-[var(--color-border-default)] last:border-b-0" key={item.title}>
            <a className="flex min-h-11 items-center justify-between gap-3 py-2 font-semibold" href="#download">
              {item.title}
              <span className="font-normal text-[var(--color-text-secondary)]">{item.type} · {item.size}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
