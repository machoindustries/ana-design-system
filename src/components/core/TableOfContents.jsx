import { useEffect, useState } from 'react'

/**
 * TableOfContents ("In this post")
 *
 * Anchor links to the H2s of a long article. Each link's target is the
 * heading's id; headings carry scroll-mt so they don't land under a sticky
 * header. Use for articles with four or more sections.
 *
 * variant 'box' (default): a tinted box above the body.
 * variant 'rail': NursingWorld's resource-page layout, a column beside the
 * body that sticks while you read, with the section in view marked by a
 * thick navy bar and aria-current="location". On phones it sits above the
 * body.
 *
 * Usage:
 *   <TableOfContents items={[{ id: 'clinicals', label: 'What Are Clinicals?' }]} />
 */
export function TableOfContents({ items, title = 'In this post', variant = 'box' }) {
  const active = useActiveSection(variant === 'rail' ? items : null)
  if (variant === 'rail') {
    return (
      <nav aria-labelledby="toc-heading" className="w-full lg:sticky lg:top-6">
        <h2 className="ds-eyebrow" id="toc-heading">{title}</h2>
        <ol className="mt-3 border-l border-[var(--color-border-default)]">
          {items.map(item => {
            const current = item.id === active
            return (
              <li key={item.id}>
                <a
                  aria-current={current ? 'location' : undefined}
                  className={`-ml-px flex min-h-11 items-center border-l-4 py-2 pl-4 text-sm leading-5 no-underline hover:underline ${current ? 'border-[var(--color-text-brand)] font-semibold text-[var(--color-text-brand)] visited:text-[var(--color-text-brand)]' : 'border-transparent text-[var(--color-text-secondary)] visited:text-[var(--color-text-secondary)]'}`}
                  href={`#${item.id}`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ol>
      </nav>
    )
  }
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

// The last section whose heading has scrolled past the top third of the
// window; the first section until then.
function useActiveSection(items) {
  const [active, setActive] = useState(items?.[0]?.id ?? null)
  useEffect(() => {
    if (!items?.length) return undefined
    const update = () => {
      const line = window.innerHeight / 3
      let current = items[0].id
      for (const item of items) {
        const heading = document.getElementById(item.id)
        if (heading && heading.getBoundingClientRect().top <= line) current = item.id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [items])
  return active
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
