/**
 * ContentHubPage.jsx
 * Example: Content Hub, the hub page. Based on dev2.nursingworld.org/content-hub/.
 *
 * Page Header (H1, description, hub search, topic links, image) → newsletter
 * CtaBand → one TopicSection per topic (three ResourceCards and View all) →
 * Recommended for you → Healthy Nurse, Healthy Nation CtaBand.
 */
import { CtaBand, FilterChips, ImagePlaceholder, NewsSearch, PageHeader, ResourceGrid, TopicSection } from '../components/core'
import { hnhnPromo, hubIntro, hubPaths, newsletterPromo, recommended, topics } from '../data/contentHubData'

export function ContentHubPage() {
  return (
    <>
      <PageHeader
        asideAlign="start"
        aside={<ImagePlaceholder alt="Nurses talking together in a hospital corridor" className="aspect-[4/3] w-full rounded-card" />}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Content Hub' }]}
        description={hubIntro.description}
        title={hubIntro.title}
      >
        <div className="flex max-w-[45rem] flex-col gap-4 pt-2">
          <NewsSearch action={hubPaths.hub} id="hub-search" label="Search the Content Hub" placeholder="Search articles, guides and more" />
          <FilterChips items={topics.map(topic => ({ label: topic.title, href: topic.href }))} label="Topics" visibleLabel="Topics:" />
        </div>
      </PageHeader>

      <CtaBand action={{ label: newsletterPromo.action, href: '#newsletter' }} eyebrow="Newsletter" title={newsletterPromo.title} variant="soft">
        {newsletterPromo.body}
      </CtaBand>

      <div className="ds-container flex flex-col gap-16 pb-16 pt-12">
        {topics.map(topic => <TopicSection key={topic.id} {...topic} />)}
        <section aria-labelledby="recommended-heading" className="flex flex-col gap-6">
          <h2 className="text-[length:var(--type-h3-size)] leading-[var(--type-h3-line-height)] text-[var(--color-text-brand)]" id="recommended-heading">Recommended for you</h2>
          <ResourceGrid items={recommended} />
        </section>
      </div>

      <CtaBand action={{ label: hnhnPromo.action, href: hnhnPromo.href }} eyebrow={hnhnPromo.eyebrow} title={hnhnPromo.title}>
        {hnhnPromo.body}
      </CtaBand>
    </>
  )
}
