import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

// Pages to show: the first, the last, and one either side of the current
// page. A gap of one page shows that page; longer gaps show a gap marker.
export function pageItems(current, total) {
  const pages = [...new Set([1, current - 1, current, current + 1, total])].filter(page => page >= 1 && page <= total).sort((a, b) => a - b)
  return pages.flatMap((page, index) => {
    const skipped = index ? page - pages[index - 1] - 1 : 0
    if (skipped === 1) return [page - 1, page]
    return skipped > 1 ? ['gap-' + page, page] : [page]
  })
}

/**
 * Pagination
 *
 * Every page is a real link (hrefFor builds its URL). Pass onPageChange to
 * handle the change in place instead of following the link.
 */
export function Pagination({ current, total, hrefFor = page => `?page=${page}`, onPageChange }) {
  const go = page => event => {
    if (!onPageChange) return
    event.preventDefault()
    onPageChange(page)
  }
  const step = 'inline-flex min-h-11 items-center gap-1 rounded-button px-3 text-sm font-semibold'
  return (
    <nav aria-label="Pagination">
      <ul className="grid grid-cols-[1fr_auto_1fr] items-center gap-1 sm:flex sm:flex-wrap sm:justify-center">
        <li className="justify-self-end">
          {current > 1
            ? <a className={`${step} no-underline hover:bg-[var(--color-background-info)]`} href={hrefFor(current - 1)} onClick={go(current - 1)}><FiChevronLeft aria-hidden="true" />Previous</a>
            : <span aria-disabled="true" className={`${step} text-[var(--color-action-disabled-text)]`}><FiChevronLeft aria-hidden="true" />Previous</span>}
        </li>
        <li className="px-2 text-center text-sm sm:hidden">Page {current} of {total}</li>
        {pageItems(current, total).map(item => typeof item === 'string'
          ? <li aria-hidden="true" className="hidden px-1 text-[var(--color-text-secondary)] sm:block" key={item}>…</li>
          : (
            <li className="hidden sm:block" key={item}>
              {item === current
                ? <span aria-current="page" className="inline-flex h-11 min-w-11 items-center justify-center rounded-button bg-[var(--color-background-dark)] px-3 font-bold text-[var(--color-text-inverse)]"><span className="sr-only">Page </span>{item}</span>
                : <a className="inline-flex h-11 min-w-11 items-center justify-center rounded-button px-3 font-semibold no-underline hover:bg-[var(--color-background-info)]" href={hrefFor(item)} onClick={go(item)}><span className="sr-only">Page </span>{item}</a>}
            </li>
          ))}
        <li className="justify-self-start">
          {current < total
            ? <a className={`${step} no-underline hover:bg-[var(--color-background-info)]`} href={hrefFor(current + 1)} onClick={go(current + 1)}>Next<FiChevronRight aria-hidden="true" /></a>
            : <span aria-disabled="true" className={`${step} text-[var(--color-action-disabled-text)]`}>Next<FiChevronRight aria-hidden="true" /></span>}
        </li>
      </ul>
    </nav>
  )
}
