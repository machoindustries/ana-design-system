/**
 * PageHeader
 *
 * The title block for content pages (news, policy, resource hubs): a
 * breadcrumb, an eyebrow, the H1, a description and an optional metadata row,
 * on the muted header background. `aside` sits beside the title on wide
 * screens (search box); `children` go below (filter chips, share row).
 *
 * The breadcrumb's last item has no href when it is the current page
 * (aria-current). An article's trail ends at its parent section, so every
 * item is a link. Links use --color-link-on-tint: blue fails on this
 * background (3.94:1).
 *
 * KNOWN ISSUE: .ds-eyebrow (Nurses Blue) is 3.94:1 on this background, below
 * AA for its 14px text. Pending brand review; see CHANGELOG.
 *
 * `narrow` sets a 960px column, for articles.
 *
 * `asideAlign`: 'end' (default) lines the aside up with the bottom of the
 * description, for a search box; 'start' lines it up with the top of the
 * title, for an image.
 */
export function PageHeader({ breadcrumbs = [], eyebrow, title, description, aside, asideAlign = 'end', children, narrow = false, headingLevel = 1 }) {
  const Heading = `h${headingLevel}`
  return (
    <section className="bg-[var(--component-page-header-background)]">
      <div className={`${narrow ? 'mx-auto max-w-[60rem] px-4 sm:px-8' : 'ds-container'} flex flex-col gap-4 pb-8 pt-7 md:pb-10`}>
        {breadcrumbs.length ? (
          <nav aria-label="Breadcrumb" className="text-sm">
            <ol className="flex flex-wrap gap-2">
              {breadcrumbs.map((crumb, index) => (
                <li className="flex gap-2" key={crumb.label}>
                  {index ? <span aria-hidden="true" className="text-[var(--color-text-secondary)]">/</span> : null}
                  {crumb.href
                    ? <a className="text-[var(--color-link-on-tint)] underline visited:text-[var(--color-link-on-tint)]" href={crumb.href}>{crumb.label}</a>
                    : <span aria-current="page" className="text-[var(--color-text-secondary)]">{crumb.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className={`flex flex-wrap justify-between gap-x-12 gap-y-6 ${asideAlign === 'start' ? 'items-start' : 'items-end'}`}>
          <div className="flex min-w-0 flex-[1_1_35rem] flex-col gap-3">
            {typeof eyebrow === 'string' ? <p className="ds-eyebrow">{eyebrow}</p> : eyebrow}
            <Heading className="text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] font-bold text-[var(--color-text-brand)] md:text-[length:var(--type-h1-size)] md:leading-[var(--type-h1-line-height)]">
              {title}
            </Heading>
            {description ? <p className="max-w-[45rem] text-xl leading-[1.875rem]">{description}</p> : null}
          </div>
          {aside ? <div className="w-full flex-[0_1_26rem]">{aside}</div> : null}
        </div>
        {children}
      </div>
    </section>
  )
}

/**
 * NewsSearch: the search-within-news box for a Page Header. A GET form to the
 * listing, so it works without JavaScript.
 */
export function NewsSearch({ action, id = 'news-search', label = 'Search news', hideLabel = false, placeholder = 'Keyword, topic or name' }) {
  return (
    <form action={action} className="flex flex-col gap-3" method="get" role="search">
      <label className={hideLabel ? 'sr-only' : 'text-sm font-semibold'} htmlFor={id}>{label}</label>
      <div className="flex gap-2">
        <input className="ds-field min-w-0 flex-1" id={id} name="q" placeholder={placeholder} type="search" />
        <button className="ds-button ds-button-primary" type="submit">Search</button>
      </div>
    </form>
  )
}
