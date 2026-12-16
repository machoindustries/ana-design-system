/**
 * NewsArticlePage.jsx
 * Example: News Article template, with the KU Leuven release (ANCC, Nov 6, 2026).
 *
 * Page Header (type eyebrow, H1, standfirst, date + organization, Share Row)
 * → lead figure → long-form body with a pull Quote and an inline figure
 * → Boilerplate → Media Contact → Related news (three compact News Cards)
 * → bottom container zone.
 *
 * A statement uses the same template with type = Statement and, usually, no
 * lead image.
 */
import { ArticleBody, ArticleDateline, ArticleFigure, Boilerplate, Button, MediaContact, NewsCard, PageHeader, Quote, ShareRow } from '../components/core'
import { ContainerZone } from '../components/showcase/NewsExampleParts'
import { formatNewsDate, kuLeuvenArticle as article, mediaContact, newsItems, newsroomPaths, orgs } from '../data/newsData'

const related = ['ancc-360000-certified', 'foundation-text-to-give', 'ana-power-of-nurses-award'].map(id => newsItems.find(item => item.id === id))

export function NewsArticlePage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Newsroom', href: newsroomPaths.landing },
          { label: 'News releases', href: newsroomPaths.listing },
        ]}
        description={article.standfirst}
        // The type only. The organization is in the date row below; an org
        // label here read as part of the breadcrumb, and ANCC blue is 3.94:1
        // on the header background. Primary text, not .ds-eyebrow, for the same reason.
        eyebrow={<p className="text-sm leading-5 font-semibold uppercase tracking-wider">{article.type}</p>}
        narrow
        title={article.title}
      >
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[var(--color-border-default)] pt-4">
          <p className="flex flex-wrap gap-x-3 text-[var(--color-text-secondary)]">
            <time dateTime={article.date}>{formatNewsDate(article.date)}</time>
            <span>{orgs[article.org].name}</span>
          </p>
          <ShareRow title={article.title} />
        </div>
      </PageHeader>

      <div className="flex flex-col items-center gap-8 px-4 pb-16 pt-10 sm:px-8">
        <ArticleFigure caption={article.leadImage.caption} credit={article.leadImage.credit} image={{ alt: article.leadImage.alt }} wide />

        <ArticleBody>
          <p><ArticleDateline>{article.dateline}</ArticleDateline> The American Nurses Credentialing Center (ANCC) today celebrated the formal inauguration of the <em>ANCC International Endowed Chair for Organizational Excellence in Healthcare</em> at Katholieke Universiteit Leuven (KU Leuven), an academic chair established with ANCC&apos;s support. The chair will fund independent research into what makes healthcare organizations strong places to work and deliver care, and is initially funded for four years.</p>
          <p>Prof. Dr. Raf Van Gestel and Em. Prof. Dr. Walter Sermeus of the Leuven Institute for Healthcare Policy will hold the chair together. Their research will examine how career development, workforce well-being, innovation and patient outcomes connect, and how those connections differ across European healthcare settings.</p>
          <Quote variant="pull" {...article.quote} />
          <p>&ldquo;We&apos;re proud to support this research at one of Europe&apos;s leading universities,&rdquo; Goettl said. &ldquo;The questions it will explore matter in every country, but the answers have to be shaped by European researchers and healthcare leaders. This chair is one of ANCC&apos;s long-term commitments to that work.&rdquo;</p>
          <ArticleFigure caption={article.inlineImage.caption} credit={article.inlineImage.credit} image={{ alt: article.inlineImage.alt }} ratio="3/2" />
          <p>&ldquo;By pooling the knowledge and experiences found within European hospitals, we aim to contribute to greater well-being for care providers, better care practices and stronger health policy,&rdquo; said Van Gestel and Sermeus.</p>
          <p>The chair adds to an established body of KU Leuven research on hospital work environments and the well-being of healthcare professionals. Its findings will be shared openly with researchers, healthcare organizations and policymakers across Europe.</p>
          <Boilerplate sections={article.boilerplates} />
          <aside aria-label="Media contact">
            <MediaContact contact={mediaContact} cta={<Button href={newsroomPaths.landing} variant="secondary">Back to newsroom</Button>} photo={{}} variant="article" />
          </aside>
        </ArticleBody>
      </div>

      <section aria-labelledby="related-news" className="border-t border-[var(--color-border-default)] bg-surface-soft">
        <div className="ds-container flex flex-col gap-6 pb-16 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[var(--color-text-brand)]" id="related-news">Related news</h2>
            <a className="inline-flex min-h-11 items-center font-semibold text-[var(--color-link-on-tint)] underline visited:text-[var(--color-link-on-tint)]" href={`${newsroomPaths.listing}?org=ancc`}>More ANCC news</a>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18.75rem),1fr))] gap-6">
            {related.map(item => <NewsCard key={item.id} size="compact" {...item} summary={undefined} />)}
          </div>
        </div>
      </section>
      <ContainerZone />
    </>
  )
}
