import { useEffect, useRef, useState } from 'react'

/**
 * LoadMore
 *
 * Shows the first `pageSize` items and a Load more link that adds the next
 * set in place. The link is a real URL to the next page (hrefFor), so it
 * works without JavaScript. After loading, focus moves to the first new
 * item, and "Showing X of Y" is announced. Use for browsing feeds such as
 * resource hubs; use Pagination for search results.
 *
 * align: 'center' (default) or 'start', to line the count and button up with
 * a results column.
 *
 * renderItem(item, focusRef) renders one item; attach focusRef to its main
 * link so focus can move to the first new item.
 *
 * Usage:
 *   <LoadMore items={resources} pageSize={12} noun="resources"
 *     listClassName="grid gap-6 sm:grid-cols-2"
 *     renderItem={(item, ref) => <ResourceCard {...item} linkRef={ref} />} />
 */
export function LoadMore({ align = 'center', items, pageSize = 12, noun = 'results', label = `Load more ${noun}`, listClassName = 'space-y-2', hrefFor = page => `?p=${page}`, renderItem }) {
  const [shown, setShown] = useState(Math.min(pageSize, items.length))
  // The index of the first item added by the last Load more, which takes focus.
  const [focusIndex, setFocusIndex] = useState(null)
  const firstNew = useRef(null)

  // A new item list (a filter or search changed) starts over.
  const [prevItems, setPrevItems] = useState(items)
  if (prevItems !== items) {
    setPrevItems(items)
    setShown(Math.min(pageSize, items.length))
    setFocusIndex(null)
  }

  useEffect(() => {
    if (focusIndex !== null) firstNew.current?.focus()
  }, [focusIndex])

  const loadMore = event => {
    event.preventDefault()
    setFocusIndex(shown)
    setShown(Math.min(shown + pageSize, items.length))
  }

  return (
    <div className="space-y-6">
      <ul className={listClassName}>
        {items.slice(0, shown).map((item, index) => (
          <li key={item.id ?? index}>{renderItem(item, index === focusIndex ? firstNew : null)}</li>
        ))}
      </ul>
      <div className={`flex flex-col gap-3 ${align === 'start' ? 'items-start' : 'items-center'}`}>
        <p aria-live="polite" className="text-sm text-[var(--color-text-secondary)]">Showing {shown} of {items.length} {noun}</p>
        {shown < items.length
          ? <a className="ds-button ds-button-secondary" href={hrefFor(Math.floor(shown / pageSize) + 1)} onClick={loadMore}>{label}</a>
          : null}
      </div>
    </div>
  )
}
