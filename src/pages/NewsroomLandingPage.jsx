/**
 * NewsroomLandingPage.jsx
 * Example: Newsroom Landing template, with both layouts as variants
 * (?layout=a, ?layout=b), since direction A or B is not chosen yet.
 *
 * A: Page Header with news search and Browse chips → lead row (featured card
 *    + two compact) → "More news" + three standard cards → dark media
 *    resources band (Media Contact, two Download Cards, inquiry CTA).
 * B: Page Header with filter chips → dated news list (first item featured
 *    with an image) beside a rail (Media Contact, downloads, email signup).
 * Both end with the bottom container zone.
 */
import { useSearchParams } from 'react-router-dom'
import { Button, FilterChips, ImagePlaceholder, MediaContact, NewsCard, NewsMeta, NewsSearch, NewsletterSignup, PageHeader } from '../components/core'
import { ContainerZone, DownloadList, DownloadTile } from '../components/showcase/NewsExampleParts'
import { browseLinks, mediaContact, mediaDownloads, newsItems, newsroomPaths } from '../data/newsData'

const realItems = newsItems.filter(item => !item.id.startsWith('sample-'))
const byId = id => realItems.find(item => item.id === id)
const hrefOf = item => item.href ?? '#news-item'
const inverseButton = 'ds-button bg-white text-[var(--color-text-brand)] hover:bg-[var(--color-background-info)] hover:text-[var(--color-text-brand)] visited:text-[var(--color-text-brand)]'

function LayoutSwitch({ layout }) {
  return (
    <div className="border-b border-[var(--color-border-default)] bg-surface-soft">
      <div className="ds-container flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
        <p className="text-sm text-[var(--color-text-secondary)]">Template variant (direction not chosen yet):</p>
        <FilterChips
          items={[
            { label: 'A: lead story and card grid', href: '?layout=a', current: layout === 'a' },
            { label: 'B: news list and rail', href: '?layout=b', current: layout === 'b' },
          ]}
          label="Layout variant"
        />
      </div>
    </div>
  )
}

function LayoutA() {
  return (
    <>
      <PageHeader
        aside={<NewsSearch action={newsroomPaths.listing} />}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Newsroom' }]}
        description="Releases, statements and announcements from ANA, ANCC and the American Nurses Foundation."
        eyebrow="Newsroom"
        title="News from the American Nurses Enterprise"
      >
        <div className="pt-2"><FilterChips items={browseLinks} label="Browse news" visibleLabel="Browse:" /></div>
      </PageHeader>

      <div className="ds-container flex flex-col gap-16 pb-16 pt-12">
        <section aria-labelledby="top-stories" className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <h2 className="sr-only" id="top-stories">Top stories</h2>
          <NewsCard size="featured" {...byId('foundation-text-to-give')} href={hrefOf(byId('foundation-text-to-give'))} />
          <div className="grid gap-6">
            {['ana-federal-workers-comp', 'ancc-360000-certified'].map(id => <NewsCard key={id} size="compact" {...byId(id)} />)}
          </div>
        </section>

        <section aria-labelledby="more-news" className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="ds-eyebrow">Latest</p>
              <h2 className="mt-2 text-[var(--color-text-brand)]" id="more-news">More news</h2>
            </div>
            <Button href={newsroomPaths.listing} variant="secondary">All news and statements</Button>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18.75rem),1fr))] gap-6">
            {['ana-lawani-statement', 'ana-power-of-nurses-award', 'ancc-ku-leuven-chair'].map(id => <NewsCard key={id} {...byId(id)} href={hrefOf(byId(id))} />)}
          </div>
        </section>
      </div>

      <section aria-labelledby="media-resources" className="bg-surface-dark text-[var(--color-text-inverse)]">
        <div className="ds-container flex flex-col gap-8 pb-16 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[40rem]">
              <p className="ds-eyebrow text-[var(--color-text-eyebrow-on-dark)]">For journalists</p>
              <h2 className="mt-2 text-[var(--color-text-inverse)]" id="media-resources">Media resources</h2>
              <p className="mt-2 text-lg">Interview requests, expert sources and brand assets. Include your deadline and we&apos;ll respond within one business day.</p>
            </div>
            <a className={inverseButton} href="#media-inquiry">Send a media inquiry</a>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr_1fr]">
            <MediaContact contact={mediaContact} photo={{}} variant="band" />
            {mediaDownloads.slice(0, 2).map(item => <DownloadTile key={item.title} {...item} />)}
          </div>
        </div>
      </section>
    </>
  )
}

// One row of Landing B's dated list. The first row is the lead story, with
// a large image; the rest lead with text and may have a small thumbnail.
function NewsListItem({ item, lead = false }) {
  return (
    <article className={`relative flex gap-6 border-b border-[var(--color-border-default)] py-6 ${lead ? 'flex-wrap' : 'items-start'}`}>
      {lead ? <ImagePlaceholder alt={item.image.alt} className="aspect-[3/2] flex-[1_1_20rem] rounded-card" /> : null}
      <div className={`flex min-w-0 flex-col gap-2 ${lead ? 'flex-[1_1_20rem]' : 'flex-1'}`}>
        <NewsMeta date={item.date} org={item.org} type={item.type} />
        <h3 className={lead ? 'text-[length:var(--type-h4-size)] leading-[var(--type-h4-line-height)] md:text-[length:var(--type-h3-size)] md:leading-[var(--type-h3-line-height)]' : 'text-xl leading-[1.625rem]'}>
          <a className={`no-underline after:absolute after:inset-0 hover:underline ${lead ? 'text-[var(--color-text-brand)]' : 'text-[var(--color-text-primary)] hover:text-[var(--color-link-default)]'}`} href={hrefOf(item)}>{item.title}</a>
        </h3>
        <p className={lead ? 'text-lg' : 'text-[var(--color-text-secondary)]'}>{item.summary}</p>
      </div>
      {!lead && item.image ? <ImagePlaceholder alt={item.image.alt} className="hidden h-[6.6875rem] w-40 shrink-0 rounded-card sm:flex" /> : null}
    </article>
  )
}

function LayoutB() {
  const chips = [
    { label: 'All', href: newsroomPaths.listing, current: true },
    ...browseLinks.slice(0, 2),
    { label: 'Foundation', href: browseLinks[2].href },
    browseLinks[3],
  ]
  return (
    <>
      <PageHeader
        aside={<FilterChips items={chips} label="Filter news" />}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Newsroom' }]}
        description="The latest releases and statements from ANA, ANCC and the American Nurses Foundation."
        title="Newsroom"
      />
      <div className="ds-container grid items-start gap-12 pb-16 pt-12 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <section aria-labelledby="latest-news">
          <h2 className="mb-2 text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] text-[var(--color-text-brand)]" id="latest-news">Latest news</h2>
          {realItems.map((item, index) => <NewsListItem item={item} key={item.id} lead={index === 0} />)}
          <div className="pt-8"><Button href={newsroomPaths.listing} variant="secondary">All news and statements</Button></div>
        </section>
        <aside aria-label="Media resources" className="flex flex-col gap-6">
          <MediaContact contact={mediaContact} cta={<Button href="#media-inquiry">Send a media inquiry</Button>} photo={{}} variant="rail" />
          <DownloadList items={mediaDownloads} />
          <NewsletterSignup>New releases and statements, sent when they&apos;re published.</NewsletterSignup>
        </aside>
      </div>
    </>
  )
}

export function NewsroomLandingPage() {
  const [params] = useSearchParams()
  const layout = params.get('layout') === 'b' ? 'b' : 'a'
  return (
    <>
      <LayoutSwitch layout={layout} />
      {layout === 'a' ? <LayoutA /> : <LayoutB />}
      <ContainerZone />
    </>
  )
}
