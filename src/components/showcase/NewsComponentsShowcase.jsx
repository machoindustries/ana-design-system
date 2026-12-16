import { ArticleBody, ArticleDateline, ArticleFigure, Boilerplate, Button, FilterChips, MediaContact, NewsCard, NewsletterSignup, ShareRow } from '../core'
import { kuLeuvenArticle, mediaContact, newsItems } from '../../data/newsData'
import { ComponentDoc } from './EnterpriseComponentsShowcase'

const [foundationLead, anaBill, ancc360, anaStatement, , kuLeuven] = newsItems

export function NewsCardShowcase() {
  return (
    <ComponentDoc
      id="news-card"
      eyebrow="Cards"
      title="News Card"
      purpose="One news release or statement in a newsroom feed, the listing or Related news. Every card shows who issued it, what kind of item it is and when: organization, type and date."
      whenToUse="Featured: the lead story on the Newsroom Landing, one per page. Standard: grids of three or more, on the landing and the listing; the summary is optional, and the listing leaves it out. Compact: beside a featured card, and for Related news at the end of an article. With no photo, use the org band, never the organization's logo as a thumbnail. The summary is its own CMS field of about 160 characters, never the first paragraph of the body. Org colors are component tokens: --component-news-org-ana (navy), -ancc (blue), -foundation (red). Brand review pending: Foundation red next to ANCC blue is the Nurses Red + Nurses Blue pairing the playbook marks NO, and a date-ordered grid can put them side by side."
      anatomy={[
        'Media: a photo (featured 16:9, standard 140px tall), or the org band: the org color with the full organization name in white caps',
        'Compact only: an 8px top rule in the org color, no media',
        'Metadata: organization (short name, in its org color), type, date written out ("November 6, 2026")',
        'Title link, which covers the card: featured 36px navy (24px on phones), standard and compact 20px',
        'Optional summary, about 160 characters',
      ]}
      code={'<NewsCard size="featured | standard | compact" org="ana | ancc | foundation" type date title summary image href />'}
    >
      <div className="space-y-6">
        <div>
          <h3 className="type-h4">Featured and compact</h3>
          <div className="mt-4 grid gap-5 xl:grid-cols-[2fr_1fr]">
            <NewsCard size="featured" {...foundationLead} />
            <div className="grid gap-5">
              <NewsCard size="compact" {...anaBill} />
              <NewsCard size="compact" {...ancc360} />
            </div>
          </div>
        </div>
        <div>
          <h3 className="type-h4">Standard: org band and photo</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <NewsCard {...anaStatement} />
            <NewsCard {...kuLeuven} />
          </div>
        </div>
      </div>
    </ComponentDoc>
  )
}

export function NewsComponentsShowcase() {
  return (
    <div className="space-y-8">
      <ComponentDoc
        id="media-contact"
        eyebrow="People"
        title="Media Contact"
        purpose="A Speaker / Person Card variant for the newsroom's press contact: an optional round photo, the Media contact label, name, title, and email and phone links."
        whenToUse="The end of every News Article, the Newsroom Landing's media resources band (band variant) and Landing B's rail (rail variant). It comes from one shared CMS item, so a change of contact updates every release; never type it into a release."
        anatomy={['Optional round photo', 'Eyebrow: Media contact', 'Name', 'Title', 'Email (mailto:) and phone (tel:) links', 'Optional CTA: Send a media inquiry, or Back to newsroom', 'Rail and article variants: a 4px Nurses Green top rule']}
        code={'<MediaContact contact={contact} photo variant="article | band | rail" cta={…} />'}
      >
        <div className="space-y-5">
          <MediaContact contact={mediaContact} cta={<Button href="#media-contact" variant="secondary">Back to newsroom</Button>} photo={{}} variant="article" />
          <div className="max-w-sm">
            <MediaContact contact={mediaContact} cta={<Button href="#media-contact">Send a media inquiry</Button>} photo={{}} variant="rail" />
          </div>
        </div>
      </ComponentDoc>

      <ComponentDoc
        id="article-body"
        eyebrow="Content"
        title="Long-form Article Body"
        purpose="Reading rules for news releases and other long reads: body size, measure, dateline, figures and captions, and where a pull quote goes."
        whenToUse="The body of a News Article, and any page of continuous prose. Body text is 18px on a 30px line, at most 720px wide (about 70 characters a line), with 20px between paragraphs. The release opens with its dateline in bold. Use one Quote (pull variant) for the key statement; other quotes stay in the copy. Figures have 8px corners and a 14px caption with the photo credit; the lead figure may run to 960px. Alt text names the people and the event."
        anatomy={['Dateline, bold, at the start of the first paragraph', 'Paragraphs: 18px / 30px, 20px apart, max 720px', 'Optional pull Quote: green top rule, 26px navy text', 'Figures: image, caption, Photo: credit', 'Lead figure: up to 960px']}
        code={'<ArticleBody><p><ArticleDateline>…</ArticleDateline> …</p><ArticleFigure image caption credit /></ArticleBody>'}
      >
        <ArticleBody>
          <p><ArticleDateline>{kuLeuvenArticle.dateline}</ArticleDateline> The American Nurses Credentialing Center (ANCC) today celebrated the formal inauguration of the <em>ANCC International Endowed Chair for Organizational Excellence in Healthcare</em> at Katholieke Universiteit Leuven (KU Leuven).</p>
          <ArticleFigure {...kuLeuvenArticle.inlineImage} image={{ alt: kuLeuvenArticle.inlineImage.alt }} ratio="3/2" />
        </ArticleBody>
      </ComponentDoc>

      <ComponentDoc
        id="boilerplate"
        eyebrow="Content"
        title="Boilerplate"
        purpose="The About paragraphs at the end of a release, set apart from the body so they read as standard text, not news."
        whenToUse="After the body of every news release, one section per organization named in it. The text comes from one shared CMS item per organization."
        anatomy={['1px divider above', 'Heading: "About [organization]", 16px uppercase in secondary text', 'Paragraph: 16px']}
        code="<Boilerplate sections={[{ heading, body }]} />"
      >
        <div className="max-w-[45rem]"><Boilerplate headingLevel={3} sections={kuLeuvenArticle.boilerplates.slice(0, 1)} /></div>
      </ComponentDoc>

      <ComponentDoc
        id="share-row"
        eyebrow="Actions"
        title="Share Row"
        purpose="Copy link, LinkedIn, Email and Print for an article, as pills at least 44px tall."
        whenToUse="In the News Article's Page Header, beside the date. Copy link and Print are buttons; LinkedIn and Email are links. After copying, the button reads Link copied, and screen readers hear it."
        anatomy={['Copy link (button; announces Link copied)', 'LinkedIn (link)', 'Email (mailto: link with the title as subject)', 'Print (button)']}
        code="<ShareRow title={title} />"
      >
        <ShareRow title={kuLeuvenArticle.title} />
      </ComponentDoc>

      <ComponentDoc
        id="filter-chips"
        eyebrow="Navigation"
        title="Filter Chips (links)"
        purpose="Pills that link to a pre-filtered listing, such as all ANCC news. Each one loads a page; they don't toggle."
        whenToUse="Browse shortcuts in the Newsroom Landing's Page Header, and Landing B's filter row. The current one, if any, is filled navy with aria-current. For combining filters, use Search Filters."
        anatomy={['Navigation landmark with a label', 'Optional visible lead-in (Browse:)', 'Pill links, at least 44px tall', 'Current: navy fill, aria-current="page"']}
        code={'<FilterChips label="Filter news" items={[{ label, href, current }]} />'}
      >
        <FilterChips items={[{ label: 'All', href: '#filter-chips', current: true }, { label: 'ANA', href: '#filter-chips' }, { label: 'ANCC', href: '#filter-chips' }, { label: 'Foundation', href: '#filter-chips' }, { label: 'Statements', href: '#filter-chips' }]} label="Filter news (example)" />
      </ComponentDoc>

      <ComponentDoc
        id="newsletter-signup"
        eyebrow="Forms"
        title="Newsletter Signup"
        purpose="A navy panel to subscribe to new releases by email."
        whenToUse="Newsroom Landing B's rail only, for now. One email field with a visible label; no placeholder text in place of the label."
        anatomy={['Heading', 'One line of copy', 'Email address label and field', 'Subscribe button (white on navy)', 'Status message, announced']}
        code="<NewsletterSignup heading>…</NewsletterSignup>"
      >
        <div className="max-w-sm"><NewsletterSignup headingLevel={3}>New releases and statements, sent when they&apos;re published.</NewsletterSignup></div>
      </ComponentDoc>
    </div>
  )
}
