import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { SiteLayout } from '../layouts/SiteLayout'
import { HomePage } from './HomePage'
import { FoundationsPage } from './FoundationsPage'
import { ComponentOverviewPage } from './ComponentOverviewPage'
import { ContentComponentsPage } from './ContentComponentsPage'
import { ActionCardComponentsPage } from './ActionCardComponentsPage'
import { FormsDataComponentsPage } from './FormsDataComponentsPage'
import { MediaComponentsPage } from './MediaComponentsPage'
import { NavigationPreviewPage } from './NavigationPreviewPage'
import { PatternsPage } from './PatternsPage'
import { TemplatesPage } from './TemplatesPage'
import { ExamplesIndexPage } from './ExamplesIndexPage'
import { ContentHubPage } from './ContentHubPage'
import { ContentHubTopicPage } from './ContentHubTopicPage'
import { ContentHubArticlePage } from './ContentHubArticlePage'
import { NursesWeek26Page } from './NursesWeek26Page'
import { NewsroomLandingPage } from './NewsroomLandingPage'
import { NewsListingPage } from './NewsListingPage'
import { NewsArticlePage } from './NewsArticlePage'
import { PlatformsPage } from './PlatformsPage'
import { DocsPage } from './DocsPage'

export function DesignSystemHome() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="foundations" element={<FoundationsPage />} />
          <Route path="components" element={<ComponentOverviewPage />} />
          <Route path="content-components" element={<ContentComponentsPage />} />
          <Route path="action-card-components" element={<ActionCardComponentsPage />} />
          <Route path="forms-data-components" element={<FormsDataComponentsPage />} />
          <Route path="media-components" element={<MediaComponentsPage />} />
          <Route path="navigation-preview" element={<NavigationPreviewPage />} />
          <Route path="patterns" element={<PatternsPage />} />
          <Route path="templates" element={<TemplatesPage />} />
          <Route path="examples" element={<ExamplesIndexPage />} />
          <Route path="examples/content-hub" element={<ContentHubPage />} />
          <Route path="examples/content-hub/becoming-a-nurse" element={<ContentHubTopicPage />} />
          <Route path="examples/content-hub/what-to-expect-during-clinicals" element={<ContentHubArticlePage />} />
          <Route path="examples/nurses-week-2026" element={<NursesWeek26Page />} />
          <Route path="examples/newsroom" element={<NewsroomLandingPage />} />
          <Route path="examples/news-listing" element={<NewsListingPage />} />
          <Route path="examples/news-article" element={<NewsArticlePage />} />
          <Route path="platforms" element={<PlatformsPage />} />
          <Route path="docs" element={<DocsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}