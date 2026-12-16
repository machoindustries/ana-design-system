import { ArticleMeta, CtaBand, HubBar, HubHero, ImageTextSplit, ResourceCard, TableOfContents, TopicSection } from '../core'
import { clinicalsArticle, hnhnPromo, hubPaths, newsletterPromo, resources, topicPage, topics } from '../../data/contentHubData'
import { ComponentDoc } from './EnterpriseComponentsShowcase'

export function ResourceCardShowcase() {
  return (
    <ComponentDoc
      id="resource-card"
      eyebrow="Cards"
      title="Resource Card"
      purpose="One Content Hub resource (an article, guide, video or podcast) in a topic section, a results grid or Related resources."
      whenToUse="Content Hub pages and any resource listing. Three across on wide screens, each at least 17rem. Read time is always written N min read. The thumbnail is the resource's photo; never a logo. Add a short summary only where cards have room to breathe, such as a featured row."
      anatomy={['Thumbnail, 16:9', 'Type tag (Article, Guide, Video, Podcast)', 'Title link, which covers the card', 'Optional summary', 'Date written out, and N min read']}
      code={'<ResourceCard type="Article" title date minutes image href />'}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <ResourceCard {...resources.clinicals} href="#resource-card" />
        <ResourceCard {...resources.nclex} href="#resource-card" summary="Study strategies and test-day tips for the NCLEX-RN." />
      </div>
    </ComponentDoc>
  )
}

export function ContentHubComponentsShowcase() {
  return (
    <div className="space-y-8">
      <ComponentDoc
        id="topic-section"
        eyebrow="Content"
        title="Topic Section"
        purpose="One topic on the Content Hub: its name, a one-line description, View all, and its three latest or chosen resources."
        whenToUse="The Content Hub page, once per topic, in the topics' order in the hub's navigation. View all goes to the topic page and names the topic for screen readers, since the link repeats down the page."
        anatomy={['Heading: the topic name', 'Description, one line', 'View all (secondary button; screen readers hear View all [topic] resources)', 'Three Resource Cards']}
        code={'<TopicSection id title description href items />'}
      >
        <TopicSection {...topics[0]} headingLevel={3} href="#topic-section" id="topic-section-example" />
      </ComponentDoc>

      <ComponentDoc
        id="table-of-contents"
        eyebrow="Navigation"
        title="Table of Contents"
        purpose="In this post: links to each section of a long article. Box: a tinted box above the body. Rail: a column beside the body that sticks while you read and marks the section in view, as on NursingWorld resource pages."
        whenToUse="Articles with four or more H2 sections. Each link goes to an H2's id. It lists H2s only; keep the labels the same as the headings. Use the rail on Content Hub resource pages; on phones it sits above the body."
        anatomy={['Navigation landmark, labelled by its heading', 'Heading: In this post', 'Numbered list of section links, at least 44px tall', 'Section headings with matching ids']}
        code={'<TableOfContents items={[{ id, label }]} variant="box | rail" />'}
      >
        <div className="max-w-[45rem]"><TableOfContents items={clinicalsArticle.toc.slice(0, 4)} title="In this post (example)" /></div>
      </ComponentDoc>

      <ComponentDoc
        id="article-meta"
        eyebrow="Content"
        title="Article Meta"
        purpose="Length and Published under a resource's title, as a definition list."
        whenToUse="Resource detail pages. Read time first, then the date written out. Add Updated when a resource is revised."
        anatomy={['Label (secondary text)', 'Value']}
        code={'<ArticleMeta items={[{ label, value }]} />'}
      >
        <ArticleMeta items={[{ label: 'Length', value: '3 min read' }, { label: 'Published', value: 'November 15, 2023' }]} />
      </ComponentDoc>

      <ComponentDoc
        id="hub-bar"
        eyebrow="Navigation"
        title="Hub Bar"
        purpose="The Content Hub's own bar under the site header: the hub's name, linking home to the hub, and Search and Topics buttons that open panels below the bar."
        whenToUse="At the top of every Content Hub page (hub, topic and resource), so readers can search or change topic from anywhere in the hub. One per page. Not a replacement for the site header."
        anatomy={['Hub name (link to the hub)', 'Search button (aria-expanded) opening a search form', 'Topics button (aria-expanded) opening the topic links', 'Opening one panel closes the other']}
        code={'<HubBar href searchAction topics={[{ title, href }]} />'}
      >
        <div className="overflow-hidden rounded-card border border-[var(--color-border-default)]">
          <HubBar href={hubPaths.hub} searchAction={hubPaths.hub} topics={topics} />
        </div>
      </ComponentDoc>

      <ComponentDoc
        id="hub-hero"
        eyebrow="Page opener"
        title="Hub Hero"
        purpose="The opener for the hub and its topic pages, as on NursingWorld: a contained, rounded card with the H1 and description in white on navy at the top left and the image filling the right half."
        whenToUse="The first thing on the Content Hub and on each topic page. Resource pages use Page Header instead. Keep the description to one or two sentences. On phones the image goes below the text at 16:9."
        anatomy={['H1 (white on navy, 11.46:1)', 'Description', 'Image (square on wide screens, 16:9 on phones)']}
        code={'<HubHero title description image={{ src, alt }} />'}
      >
        <div className="[&>div]:p-0">
          <HubHero description={topicPage.description} image={{ alt: 'Nursing student practicing with a syringe' }} title={topicPage.title} />
        </div>
      </ComponentDoc>

      <ComponentDoc
        id="image-text-split"
        eyebrow="Promotion"
        title="Image / Text Split"
        purpose="An image beside a heading, a line or two of copy and one action, on the page background. Promoted from the Image / text split on the Media page."
        whenToUse="Partner promos on Content Hub pages, such as Healthy Nurse, Healthy Nation. The heading uses the hub heading colour, so it must stay large (24px bold or more). The button names where it goes."
        anatomy={['Image (4:3, left on wide screens)', 'Heading (Nurses Green, large text only)', 'Copy', 'One action']}
        code={'<ImageTextSplit title image={{ src, alt }} action={{ label, href }}>Copy</ImageTextSplit>'}
      >
        <div className="[&>section]:px-0 [&>section]:py-0">
          <ImageTextSplit action={{ label: hnhnPromo.action, href: '#image-text-split' }} headingLevel={3} image={{ alt: 'Two nurses in workout clothes flexing and smiling' }} title={hnhnPromo.title}>{hnhnPromo.body}</ImageTextSplit>
        </div>
      </ComponentDoc>

      <ComponentDoc
        id="cta-band"
        eyebrow="Promotion"
        title="CTA Band"
        purpose="A full-width band with an eyebrow, a heading, a line of copy and one action: a newsletter, a partner program or membership."
        whenToUse="Between sections of a hub or topic page, at most one of each variant on a page. Dark for partner programs and membership, soft for the newsletter. Not dismissible; for a thin announcement strip use Promo Banner. The action's label says where it goes."
        anatomy={['Eyebrow (on soft, navy: the blue eyebrow is 4.23:1 there)', 'Heading', 'One or two lines of copy', 'One action']}
        code={'<CtaBand variant="dark | soft" eyebrow title action={{ label, href }} />'}
      >
        <div className="space-y-4 overflow-hidden rounded-card">
          <CtaBand action={{ label: newsletterPromo.action, href: '#cta-band' }} eyebrow="Newsletter" headingLevel={3} title={newsletterPromo.title} variant="soft">{newsletterPromo.body}</CtaBand>
          <CtaBand action={{ label: hnhnPromo.action, href: '#cta-band' }} eyebrow={hnhnPromo.eyebrow} headingLevel={3} title={hnhnPromo.title}>{hnhnPromo.body}</CtaBand>
        </div>
      </ComponentDoc>
    </div>
  )
}
