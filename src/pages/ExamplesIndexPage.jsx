import { Card, Page, Section, SectionHeading, Stack } from '../components/core'

// Every example in the kit, grouped by experience. Add new examples here, in
// designKitNavigation.js and in DesignSystemHome.jsx.
const groups = [
  {
    title: 'Content Hub',
    intro: 'Based on the Content Hub on dev2.nursingworld.org, rebuilt with kit components.',
    items: [
      ['Content Hub', 'The hub: topic sections, recommended resources, newsletter and partner bands.', '/examples/content-hub'],
      ['Topic page', 'Becoming a Nurse: most popular, search with filters, Load More, related products.', '/examples/content-hub/becoming-a-nurse'],
      ['Resource detail', 'What to Expect During Nursing Clinicals: table of contents, long-form body, related resources.', '/examples/content-hub/what-to-expect-during-clinicals'],
    ],
  },
  {
    title: 'Newsroom',
    intro: 'The newsroom templates, from the newsroom design handoff.',
    items: [
      ['Newsroom Landing', 'Lead story and news cards, media resources. Layouts A and B.', '/examples/newsroom'],
      ['News Listing', 'All news with filters, sort and pagination.', '/examples/news-listing'],
      ['News Article', 'A news release: the KU Leuven chair.', '/examples/news-article'],
    ],
  },
  {
    title: 'Campaigns',
    intro: 'Campaign landing pages.',
    items: [
      ['Nurses Week 2026', 'Campaign landing page with a toolkit, webinars and a donation section.', '/examples/nurses-week-2026'],
    ],
  },
]

export function ExamplesIndexPage() {
  return (
    <Page eyebrow="Examples" title="All examples" intro="Reference implementations that assemble kit components into real ANA experiences, with real or clearly marked sample content.">
      {groups.map(group => (
        <Section key={group.title}>
          <Stack gap={6}>
            <SectionHeading title={group.title}>{group.intro}</SectionHeading>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map(([title, body, href]) => (
                <Card href={href} key={title} linkText={`View ${title}`} title={title}>{body}</Card>
              ))}
            </div>
          </Stack>
        </Section>
      ))}
    </Page>
  )
}
