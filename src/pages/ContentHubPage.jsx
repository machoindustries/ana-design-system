/**
 * ContentHubPage.jsx
 * Example: Content Hub, the hub page. Based on dev2.nursingworld.org/content-hub/,
 * at NursingWorld's sizes (full width, no docs sidebar).
 *
 * Hub bar (hub name, Search, Topics) → Hub hero → newsletter CtaBand → one
 * TopicSection per topic → Recommended for you → Healthy Nurse, Healthy
 * Nation image and text split.
 */
import { CtaBand, HubBar, HubHero, ImageTextSplit, ResourceGrid, TopicSection, hubHeadingClass } from '../components/core'
import { hnhnPromo, hubIntro, hubPaths, newsletterPromo, recommended, topics } from '../data/contentHubData'

export function ContentHubPage() {
  return (
    <>
      <HubBar href={hubPaths.hub} searchAction={hubPaths.hub} topics={topics} />
      <HubHero description={hubIntro.description} image={{ alt: 'Nurses talking together in a hospital corridor' }} title={hubIntro.title} />

      <div className="mt-12">
        <CtaBand action={{ label: newsletterPromo.action, href: '#newsletter' }} eyebrow="Newsletter" title={newsletterPromo.title} variant="soft">
          {newsletterPromo.body}
        </CtaBand>
      </div>

      <div className="ds-container flex flex-col gap-16 pb-4 pt-12">
        {topics.map(topic => <TopicSection key={topic.id} {...topic} />)}
        <section aria-labelledby="recommended-heading" className="flex flex-col gap-6">
          <h2 className={hubHeadingClass} id="recommended-heading">Recommended for You</h2>
          <ResourceGrid items={recommended} />
        </section>
      </div>

      <ImageTextSplit action={{ label: hnhnPromo.action, href: hnhnPromo.href }} image={{ alt: 'Two nurses in workout clothes flexing and smiling' }} title={hnhnPromo.title}>
        {hnhnPromo.body}
      </ImageTextSplit>
    </>
  )
}
