/**
 * NewsListingPage.jsx
 * Example: News Listing template (all news releases and statements).
 *
 * Page Header with search → Search Filters in a left rail (a Filters button
 * below lg) beside the results: an announced count, sort, active filter
 * chips, a News Card grid and Pagination. Organization, Type and Year are
 * separate groups, so filters combine ("ANCC statements in 2025"): options in
 * one group widen the results, groups narrow them.
 *
 * The browse chips on the Newsroom Landing link here pre-filtered
 * (?org=ancc, ?type=statement); the search box sends ?q=. In this kit
 * filtering runs on the sample data; in Optimizely it is a Search &
 * Navigation query with the same URL parameters.
 */
import { useId, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ActiveFilters, FilterPanel, FiltersButton, NewsCard, NewsSearch, PageHeader, Pagination } from '../components/core'
import { ContainerZone } from '../components/showcase/NewsExampleParts'
import { newsItems, newsroomPaths, orgs } from '../data/newsData'

const PAGE_SIZE = 6
const types = ['News release', 'Statement', 'Joint statement']
const years = [...new Set(newsItems.map(item => item.date.slice(0, 4)))].sort().reverse()
const keyOf = {
  org: item => `org:${item.org}`,
  type: item => `type:${item.type}`,
  year: item => `year:${item.date.slice(0, 4)}`,
}
const count = (key, value) => newsItems.filter(item => keyOf[key](item) === value).length

const groups = [
  { label: 'Organization', key: 'org', options: Object.entries(orgs).map(([id, org]) => ({ id: `org:${id}`, label: org.name === 'American Nurses Foundation' ? org.name : org.short, count: count('org', `org:${id}`) })) },
  { label: 'Type', key: 'type', options: types.map(type => ({ id: `type:${type}`, label: type, count: count('type', `type:${type}`) })) },
  { label: 'Year', key: 'year', initialVisible: 3, moreLabel: 'Show earlier years', options: years.map(year => ({ id: `year:${year}`, label: year, count: count('year', `year:${year}`) })) },
]

// ?org=ancc and ?type=statement, from the landing page's browse chips.
function initialFilters(params) {
  const selected = []
  const org = params.get('org')
  if (org && orgs[org]) selected.push(`org:${org}`)
  const type = types.find(t => t.toLowerCase() === params.get('type'))
  if (type) selected.push(`type:${type}`)
  return selected
}

export function NewsListingPage() {
  const [params] = useSearchParams()
  const query = (params.get('q') ?? '').trim()
  const [selected, setSelected] = useState(() => initialFilters(params))
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const toggle = id => {
    setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
    setPage(1)
  }
  const clear = () => { setSelected([]); setPage(1) }

  const results = useMemo(() => {
    const matches = newsItems.filter(item => {
      if (query && !`${item.title} ${item.summary}`.toLowerCase().includes(query.toLowerCase())) return false
      return groups.every(group => {
        const chosen = selected.filter(id => id.startsWith(`${group.key}:`))
        return !chosen.length || chosen.includes(keyOf[group.key](item))
      })
    })
    return matches.sort((a, b) => sort === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date))
  }, [query, selected, sort])

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const shown = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const status = `${results.length} ${results.length === 1 ? 'result' : 'results'}${query ? ` for “${query}”` : ''}`

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Newsroom', href: newsroomPaths.landing }, { label: 'All news' }]}
        title="News releases and statements"
      >
        <div className="max-w-[40rem] pt-2">
          <NewsSearch action={newsroomPaths.listing} hideLabel placeholder="Search news" />
        </div>
      </PageHeader>

      <div className="ds-container grid items-start gap-10 pb-16 pt-10 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside aria-labelledby="filter-results" className="flex flex-col gap-4 lg:sticky lg:top-24">
          <h2 className="sr-only text-xl leading-[1.625rem] text-[var(--color-text-brand)] lg:not-sr-only" id="filter-results">Filter results</h2>
          <FilterPanel groups={groups} id={panelId} onToggle={toggle} open={open} selected={selected} />
        </aside>

        <section aria-labelledby="results-heading" className="flex min-w-0 flex-col gap-6">
          <h2 className="sr-only" id="results-heading">Results</h2>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p aria-live="polite" className="text-lg font-semibold" role="status">{status}</p>
            <div className="flex flex-wrap items-center gap-3">
              <FiltersButton controls={panelId} count={selected.length} onClick={() => setOpen(!open)} open={open} />
              <label className="text-sm font-semibold" htmlFor="news-sort">Sort</label>
              <select className="ds-field w-auto py-2" id="news-sort" onChange={event => { setSort(event.target.value); setPage(1) }} value={sort}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>
          </div>
          <ActiveFilters groups={groups} onClear={clear} onToggle={toggle} selected={selected} />

          {shown.length ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15.5rem),1fr))] gap-6">
              {shown.map(item => <NewsCard key={item.id} {...item} href={item.href ?? '#news-item'} summary={undefined} />)}
            </div>
          ) : (
            <div className="rounded-card bg-surface-soft p-6">
              <h3 className="text-xl leading-[1.625rem]">No news matches {query ? 'this search and these filters' : 'these filters'}</h3>
              <p className="mt-2 text-[var(--color-text-secondary)]">Try removing a filter, or search for a broader term.</p>
              {selected.length ? <button className="ds-button ds-button-secondary mt-4" onClick={clear} type="button">Clear all filters</button> : null}
            </div>
          )}

          {totalPages > 1 ? <Pagination current={current} onPageChange={setPage} total={totalPages} /> : null}
        </section>
      </div>
      <ContainerZone />
    </>
  )
}
