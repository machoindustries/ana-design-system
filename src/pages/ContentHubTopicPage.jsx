/**
 * ContentHubTopicPage.jsx
 * Example: Content Hub topic page, Becoming a Nurse. Based on
 * dev2.nursingworld.org/content-hub/becoming-a-nurse/, at NursingWorld's
 * sizes (full width, no docs sidebar).
 *
 * Hub bar → Hub hero → Most Popular (three ResourceCards) → Search [topic]:
 * search box, then Search Filters and related topic links in a left rail
 * beside three-across results with Load More → Healthy Nurse, Healthy Nation
 * image and text split → You May Also Like (Product Cards).
 *
 * Cleaned up from dev2: "Most Popular" replaces the internal block label
 * dev2 can show as a heading; the promo's button names where it goes (dev2's
 * says "Nursing Leadership"); each certification appears once.
 */
import { useId, useMemo, useState } from 'react'
import { ActiveFilters, FilterPanel, FiltersButton, HubBar, HubHero, ImageTextSplit, LoadMore, ProductCardGrid, ResourceCard, ResourceGrid, hubHeadingClass } from '../components/core'
import { hnhnPromo, hubPaths, topicPage as topic, topics } from '../data/contentHubData'

const groups = [
  { label: 'Media Type', options: [{ id: 'type:Article', label: 'Article', count: topic.results.length }] },
  { label: 'Subtopic', options: topic.subtopics.map(sub => ({ id: `sub:${sub.id}`, label: sub.label, count: topic.results.filter(item => item.subtopic === sub.id).length })) },
]

export function ContentHubTopicPage() {
  const [selected, setSelected] = useState([])
  const [draft, setDraft] = useState('')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const toggle = id => setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])

  const results = useMemo(() => {
    const types = selected.filter(id => id.startsWith('type:')).map(id => id.slice(5))
    const subs = selected.filter(id => id.startsWith('sub:')).map(id => id.slice(4))
    const q = query.trim().toLowerCase()
    return topic.results.filter(item =>
      (!types.length || types.includes(item.type)) &&
      (!subs.length || subs.includes(item.subtopic)) &&
      (!q || item.title.toLowerCase().includes(q)))
  }, [selected, query])

  return (
    <>
      <HubBar href={hubPaths.hub} searchAction={hubPaths.hub} topics={topics} />
      <HubHero description={topic.description} image={{ alt: 'Nursing student practicing with a syringe' }} title={topic.title} />

      <div className="ds-container flex flex-col gap-16 pb-4 pt-14">
        <section aria-labelledby="popular-heading" className="flex flex-col gap-6">
          <h2 className={hubHeadingClass} id="popular-heading">Most Popular</h2>
          <ResourceGrid items={topic.featured} />
        </section>

        <section aria-labelledby="search-topic-heading" className="flex flex-col gap-8">
          <div>
            <h2 className={hubHeadingClass} id="search-topic-heading">Search {topic.title}</h2>
            <form className="mt-4 flex max-w-[45rem] flex-col gap-2" onSubmit={event => { event.preventDefault(); setQuery(draft) }} role="search">
              <label className="text-sm font-semibold" htmlFor="topic-search">Enter a search term to filter results below</label>
              <div className="flex gap-2">
                <input className="ds-field min-w-0 flex-1" id="topic-search" onChange={event => setDraft(event.target.value)} type="search" value={draft} />
                <button className="ds-button ds-button-primary" type="submit">Search</button>
              </div>
            </form>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
            {/* Source order is filters, results, related topics, so phones show the links after the
                results; on wide screens the grid puts the links under the filters, as on NursingWorld. */}
            <aside aria-label="Filters" className="lg:col-start-1 lg:row-start-1">
              <FilterPanel groups={groups} id={panelId} onToggle={toggle} open={open} selected={selected} />
            </aside>
            <div className="flex min-w-0 flex-col gap-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <h3 className="sr-only" id="results-heading">Results</h3>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold">{results.length} {results.length === 1 ? 'resource' : 'resources'}{query ? ` for “${query}”` : ''}</p>
                <FiltersButton controls={panelId} count={selected.length} onClick={() => setOpen(!open)} open={open} />
              </div>
              <ActiveFilters groups={groups} headingLevel={4} onClear={() => setSelected([])} onToggle={toggle} selected={selected} />
              {results.length ? (
                <LoadMore
                  align="start"
                  items={results}
                  listClassName="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-6"
                  noun="resources"
                  pageSize={12}
                  renderItem={(item, ref) => <ResourceCard headingLevel={4} linkRef={ref} {...item} />}
                />
              ) : (
                <div aria-live="polite" className="rounded-card bg-surface-soft p-6">
                  <p className="text-xl font-bold">No resources match</p>
                  <p className="mt-2 text-[var(--color-text-secondary)]">Try a different search term, or remove a filter.</p>
                </div>
              )}
            </div>
            <nav aria-labelledby="related-topics-heading" className="lg:col-start-1 lg:row-start-2">
              <h3 className="sr-only" id="related-topics-heading">Related topics</h3>
              <ul className="flex flex-col">
                {topic.related.map(link => <li key={link.label}><a className="inline-flex min-h-11 items-center font-semibold" href={link.href}>{link.label}</a></li>)}
              </ul>
            </nav>
          </div>
        </section>
      </div>

      <ImageTextSplit action={{ label: hnhnPromo.action, href: hnhnPromo.href }} image={{ alt: 'Two nurses in workout clothes flexing and smiling' }} title={hnhnPromo.title}>
        {hnhnPromo.body}
      </ImageTextSplit>

      <section aria-labelledby="also-like-heading" className="ds-container flex flex-col gap-6 pb-16">
        <h2 className={hubHeadingClass} id="also-like-heading">You May Also Like</h2>
        <ProductCardGrid products={topic.products} />
      </section>
    </>
  )
}
