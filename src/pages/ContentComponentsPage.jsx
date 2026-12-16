import { Page, Section, SectionHeading, Stack } from "../components/core"
import { EnterpriseComponentsShowcase } from "../components/showcase/EnterpriseComponentsShowcase"
import { NewsComponentsShowcase } from "../components/showcase/NewsComponentsShowcase"
import { ReadinessResultShowcase } from "../components/showcase/ReadinessResultShowcase"

export function ContentComponentsPage() {
  return (
    <Page eyebrow="Component examples" title="Content components" intro="Reusable content, structure, resource, people, event, and authority patterns added as part of the design-system evolution.">
      <Section>
        <EnterpriseComponentsShowcase />
      </Section>
      <Section>
        <Stack gap={6}>
          <SectionHeading title="Newsroom components">Media contact, long-form article body, boilerplate, share row, link filter chips and newsletter signup, for the newsroom templates. News Card is on the Actions and cards page.</SectionHeading>
          <NewsComponentsShowcase />
        </Stack>
      </Section>
      <Section>
        <Stack gap={6}>
          <SectionHeading title="Readiness profile result" />
          <ReadinessResultShowcase />
        </Stack>
      </Section>
    </Page>
  )
}
