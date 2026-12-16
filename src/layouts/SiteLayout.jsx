import { useNavigate, useLocation } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { DesignKitHeader } from './DesignKitHeader'
import { DesignKitSidebar } from './DesignKitSidebar'
import { DesignKitFooter } from './DesignKitFooter'
import { ScrollToTop } from '../components/core'
import { allNavPages } from '../data/designKitNavigation'

export function SiteLayout() {
  const navigate = useNavigate()
  const location = useLocation()

  // Derive activePage from the current URL path
  const activePage = location.pathname.replace('/', '') || 'home'
  // Example pages (not the /examples index) render without the docs sidebar.
  const example = activePage.startsWith('examples/') ? allNavPages.find(page => page.id === activePage) ?? { label: 'Example' } : null

  return (
    <>
      <ScrollToTop />
      <DesignKitHeader activePage={activePage} onNavigate={(id) => navigate(id === 'home' ? '/' : `/${id}`)} />
      {example ? (
        // Example pages run full width, as they will on NursingWorld, so their
        // sizing matches production. A slim bar replaces the docs sidebar.
        <>
          <div className="border-b border-[var(--color-border-default)] bg-surface-soft">
            <div className="ds-container flex min-h-11 flex-wrap items-center gap-x-3 text-sm">
              <a className="font-semibold text-[var(--color-link-on-tint)] underline visited:text-[var(--color-link-on-tint)]" href="/examples">All examples</a>
              <span aria-hidden="true" className="text-[var(--color-text-secondary)]">/</span>
              <span className="text-[var(--color-text-secondary)]">Example: {example.label}</span>
            </div>
          </div>
          <main id="main">
            <Outlet />
          </main>
        </>
      ) : (
        <div className="ds-page-with-rail">
          <DesignKitSidebar />
          <main id="main">
            <Outlet />
          </main>
        </div>
      )}
      <DesignKitFooter />
    </>
  )
}