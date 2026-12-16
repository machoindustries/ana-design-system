import { DataTable, Page, Section } from "../components/core"
import { templates } from "../data/systemData"

export function TemplatesPage() {
  return (
    <Page eyebrow="Page architecture" title="Template library" intro="The recommended CMS model is hybrid: structured page types with optional top and bottom container zones for governed flexibility.">
      <Section>
        <div className="rounded-2xl bg-white p-6 shadow-ana">
          <pre className="overflow-x-auto text-sm"><code>{`Page Template\n├── Structured fields\n├── Optional Top Container\n├── Main Content Area\n└── Optional Bottom Container`}</code></pre>
        </div>
        <div className="mt-8">
          <DataTable columns={['Template', 'Family', 'Core components']} rows={templates} />
        </div>
        <div className="mt-8">
          <h2 className="type-h4">Built examples</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><a href="/examples/content-hub">Content Hub</a>, <a href="/examples/content-hub/becoming-a-nurse">Content Hub Topic</a> and <a href="/examples/content-hub/what-to-expect-during-clinicals">Content Hub Resource</a></li>
            <li><a href="/examples/newsroom">Newsroom Landing</a>, layouts A and B</li>
            <li><a href="/examples/news-listing">News Listing</a></li>
            <li><a href="/examples/news-article">News Article</a></li>
          </ul>
        </div>
      </Section>
    </Page>
  )
}