/**
 * ContentHubTopicPage.jsx
 * Example: Content Hub topic page, Becoming a Nurse. Based on
 * dev2.nursingworld.org/content-hub/becoming-a-nurse/.
 *
 * Page Header with the topic image → Most popular (three ResourceCards) →
 * search within the topic, with Search Filters (Media type, Subtopic) beside
 * the results and Load More → related topics → Healthy Nurse, Healthy Nation
 * CtaBand → You may also like (Product Cards).
 *
 * Cleaned up from dev2: "Most popular" replaces the internal block label
 * dev2 shows as a heading; the CTA's label names where it goes (dev2's says
 * "Nursing Leadership"); each certification appears once.
 */
import { useId, useMemo, useState } from 'react'
import { ActiveFilters, CtaBand, FilterChips, FilterPanel, FiltersButton, ImagePlaceholder, LoadMore, PageHeader, ProductCardGrid, ResourceCard, ResourceGrid } from '../components/core'
import { hnhnPromo, hubPaths, topicPage as topic } from '../data/contentHubData'

const groups = [
  { label: 'Media type', options: [{ id: 'type:Article', label: 'Article', count: topic.results.length }] },
  { label: 'Subtopic', options: topic.subtopics.map(sub => ({ id: `sub:${sub.id}`, label: sub.label, count: topic.results.filter(item => item.subtopic === sub.id).length })) },
]

export function ContentHubTopicPage() {
  const [selected, setSelected] = useState([])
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
      <PageHeader
        asideAlign="start"
        aside={<ImagePlaceholder alt="Nursing student practicing with a syringe" className="aspect-[4/3] w-full rounded-card" />}
        breadcrumbs={[{ label: 'Content Hub', href: hubPaths.hub }, { label: topic.title }]}
        description={topic.description}
        title={topic.title}
      />

      <div className="ds-container flex flex-col gap-16 pb-16 pt-12">
        <section aria-labelledby="popular-heading" className="flex flex-col gap-6">
          <h2 className="text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] text-[var(--color-text-brand)]" id="popular-heading">Most popular</h2>
          <ResourceGrid items={topic.featured} />
        </section>

        <section aria-labelledby="search-topic-heading" className="flex flex-col gap-6">
          <div className="max-w-[40rem]">
            <h2 className="text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] text-[var(--color-text-brand)]" id="search-topic-heading">Search {topic.title}</h2>
            <form className="mt-4 flex flex-col gap-2" onSubmit={event => event.preventDefault()} role="search">
              <label className="text-sm font-semibold" htmlFor="topic-search">Search term</label>
              <input className="ds-field" id="topic-search" onChange={event => setQuery(event.target.value)} placeholder="Filter the results below" type="search" value={query} />
              <p className="ds-help mt-0">Results update as you type.</p>
            </form>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[18rem_minmax(0,1fr)]">
            <aside aria-labelledby="filters-heading" className="flex flex-col gap-4">
              <h3 className="sr-only text-xl leading-[1.625rem] text-[var(--color-text-brand)] lg:not-sr-only" id="filters-heading">Filters</h3>
              <FilterPanel groups={groups} id={panelId} onToggle={toggle} open={open} selected={selected} />
            </aside>
            <div className="flex min-w-0 flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl leading-[1.625rem]" id="results-heading">Results</h3>
                <FiltersButton controls={panelId} count={selected.length} onClick={() => setOpen(!open)} open={open} />
              </div>
              <ActiveFilters groups={groups} headingLevel={4} onClear={() => setSelected([])} onToggle={toggle} selected={selected} />
              {results.length ? (
                <LoadMore
                  items={results}
                  listClassName="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15.5rem),1fr))] gap-6"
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
          </div>
        </section>

        <section aria-labelledby="related-topics-heading" className="flex flex-col gap-4">
          <h2 className="text-xl leading-[1.625rem] text-[var(--color-text-brand)]" id="related-topics-heading">Explore related topics</h2>
          <FilterChips items={topic.related} label="Related topics" />
        </section>
      </div>

      <CtaBand action={{ label: hnhnPromo.action, href: hnhnPromo.href }} eyebrow={hnhnPromo.eyebrow} title={hnhnPromo.title}>
        {hnhnPromo.body}
      </CtaBand>

      <section aria-labelledby="also-like-heading" className="ds-container flex flex-col gap-6 py-14">
        <h2 className="text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] text-[var(--color-text-brand)]" id="also-like-heading">You may also like</h2>
        <ProductCardGrid products={topic.products} />
      </section>
    </>
  )
}
