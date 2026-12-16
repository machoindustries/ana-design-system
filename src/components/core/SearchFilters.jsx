import { useId, useState } from 'react'
import { FiChevronDown, FiFilter } from 'react-icons/fi'

/**
 * Search Filters
 *
 * Checkbox facets with counts in collapsible groups, removable active-filter
 * chips with Clear all, and a Filters button below the large breakpoint.
 *
 * The parts are exported separately so a listing can put the panel in a left
 * rail and the count and chips above the results:
 *   FilterPanel    the groups (pass `id`, and `open` for small screens)
 *   FiltersButton  shows/hides the panel below lg; shows how many are on
 *   ActiveFilters  the chips and Clear all
 * SearchFilters puts them in one column, as on the Content components page.
 *
 * A group can show its first options and hide the rest behind a button:
 *   { label: 'Year', initialVisible: 3, moreLabel: 'Show earlier years', options: [...] }
 */

export const flattenOptions = groups => groups.flatMap(group => group.options.flatMap(option => [option, ...(option.children ?? [])]))

function FilterOption({ option, selected, onToggle }) {
  return (
    <li>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
        <input checked={selected.includes(option.id)} className="h-5 w-5 shrink-0 accent-[var(--color-action-primary)]" onChange={() => onToggle(option.id)} type="checkbox" />
        <span className="flex-1">{option.label}</span>
        <span className="text-[var(--color-text-secondary)]">{option.count}<span className="sr-only"> results</span></span>
      </label>
      {option.children ? (
        <ul className="ml-8 border-l border-[var(--color-border-default)] pl-3">
          {option.children.map(child => <FilterOption key={child.id} onToggle={onToggle} option={child} selected={selected} />)}
        </ul>
      ) : null}
    </li>
  )
}

function FilterGroup({ group, selected, onToggle }) {
  const listId = useId()
  // Hidden options stay visible while one of them is selected.
  const hiddenSelected = group.initialVisible && group.options.slice(group.initialVisible).some(option => selected.includes(option.id))
  const [expanded, setExpanded] = useState(false)
  const showAll = !group.initialVisible || expanded || hiddenSelected
  const options = showAll ? group.options : group.options.slice(0, group.initialVisible)
  return (
    <details className="group border-b border-[var(--color-border-default)] py-2 last:border-b-0" open>
      <summary className="flex min-h-11 cursor-pointer items-center justify-between font-semibold">{group.label}<FiChevronDown aria-hidden="true" className="transition group-open:rotate-180" /></summary>
      <fieldset>
        <legend className="sr-only">{group.label}</legend>
        <ul id={listId}>
          {options.map(option => <FilterOption key={option.id} onToggle={onToggle} option={option} selected={selected} />)}
        </ul>
        {group.initialVisible && group.options.length > group.initialVisible && !hiddenSelected ? (
          <button aria-controls={listId} aria-expanded={showAll} className="min-h-11 text-sm font-semibold text-[var(--color-text-link)] underline underline-offset-4" onClick={() => setExpanded(!expanded)} type="button">
            {showAll ? 'Show fewer' : group.moreLabel ?? 'Show more'}
          </button>
        ) : null}
      </fieldset>
    </details>
  )
}

export function FilterPanel({ groups, selected, onToggle, id, open = false }) {
  return (
    <div className={`${open ? 'block' : 'hidden'} space-y-2 rounded-card border border-[var(--color-border-default)] bg-white p-4 lg:block`} id={id}>
      {groups.map(group => <FilterGroup group={group} key={group.label} onToggle={onToggle} selected={selected} />)}
    </div>
  )
}

export function FiltersButton({ controls, open, onClick, count }) {
  return (
    <button aria-controls={controls} aria-expanded={open} className="ds-button ds-button-secondary gap-2 lg:hidden" onClick={onClick} type="button">
      <FiFilter aria-hidden="true" /> Filters{count ? ` (${count})` : ''}
    </button>
  )
}

export function ActiveFilters({ groups, selected, onToggle, onClear, headingLevel = 3 }) {
  if (!selected.length) return null
  const Heading = `h${headingLevel}`
  const all = flattenOptions(groups)
  const labelFor = id => all.find(option => option.id === id)?.label ?? id
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Heading className="sr-only">Active filters</Heading>
      {selected.map(id => (
        <button aria-label={`Remove filter: ${labelFor(id)}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border-default)] px-3 text-sm font-semibold" key={id} onClick={() => onToggle(id)} type="button">
          {labelFor(id)} <span aria-hidden="true">×</span>
        </button>
      ))}
      <button className="min-h-11 px-2 text-sm font-semibold text-[var(--color-text-link)] underline underline-offset-4" onClick={onClear} type="button">Clear all</button>
    </div>
  )
}

export function SearchFilters({ groups, selected, onToggle, onClear, status }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="font-semibold">{status}</p>
        <FiltersButton controls={panelId} count={selected.length} onClick={() => setOpen(!open)} open={open} />
      </div>
      <ActiveFilters groups={groups} onClear={onClear} onToggle={onToggle} selected={selected} />
      <FilterPanel groups={groups} id={panelId} onToggle={onToggle} open={open} selected={selected} />
    </div>
  )
}
