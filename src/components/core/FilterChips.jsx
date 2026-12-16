import { pillBase, pillClass } from './ShareRow'

/**
 * FilterChips (link variant)
 *
 * Pills that link to a pre-filtered listing URL, such as /news?org=ancc. They
 * are links, not toggles: each one loads a page. The current one, if any, is
 * filled navy and has aria-current="page". At least 44px tall. Use for the
 * newsroom's "Browse" shortcuts and Landing B's filter row; use Search
 * Filters when people combine several filters.
 *
 * Usage:
 *   <FilterChips label="Browse news" visibleLabel="Browse:" items={[{ label: 'ANA', href: '/news?org=ana' }]} />
 */
export function FilterChips({ label, visibleLabel, items }) {
  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-3">
      {visibleLabel ? <span aria-hidden="true" className="text-sm font-semibold">{visibleLabel}</span> : null}
      <ul className="flex flex-wrap gap-2">
        {items.map(item => (
          <li key={item.label}>
            <a
              aria-current={item.current ? 'page' : undefined}
              className={item.current
                ? `${pillBase} border-[var(--color-background-dark)] bg-surface-dark text-[var(--color-text-inverse)] hover:bg-surface-dark hover:text-[var(--color-text-inverse)] visited:text-[var(--color-text-inverse)]`
                : `${pillClass} visited:text-[var(--color-text-brand)]`}
              href={item.href}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
