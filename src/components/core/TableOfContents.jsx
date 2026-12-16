/**
 * TableOfContents ("In this post")
 *
 * Anchor links to the H2s of a long article, above the body. Each link's
 * target is the heading's id; headings carry scroll-mt so they don't land
 * under a sticky header. Use for articles with four or more sections.
 *
 * Usage:
 *   <TableOfContents items={[{ id: 'clinicals', label: 'What Are Clinicals?' }]} />
 */
export function TableOfContents({ items, title = 'In this post' }) {
  return (
    <nav aria-labelledby="toc-heading" className="w-full rounded-card bg-surface-soft p-5 sm:p-6">
      <h2 className="text-base leading-6 font-bold uppercase tracking-wider text-[var(--color-text-secondary)]" id="toc-heading">{title}</h2>
      <ol className="mt-3 grid gap-1">
        {items.map(item => (
          <li key={item.id}>
            <a className="inline-flex min-h-11 items-center font-semibold text-[var(--color-link-on-tint)] underline visited:text-[var(--color-link-on-tint)]" href={`#${item.id}`}>{item.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * ArticleMeta: Length and Published, as a definition list, under an article's
 * title. Labels in secondary text, values in primary.
 */
export function ArticleMeta({ items }) {
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-2 text-base">
      {items.map(({ label, value }) => (
        <div className="flex gap-2" key={label}>
          <dt className="text-[var(--color-text-secondary)]">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
