# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org).

## [Unreleased]

### Added

- Content Hub previews, based on https://dev2.nursingworld.org/content-hub/ and rebuilt with kit components: **Content Hub** (`/examples/content-hub`), the **Becoming a Nurse** topic page (`/examples/content-hub/becoming-a-nurse`) and the resource **What to Expect During Nursing Clinicals** (`/examples/content-hub/what-to-expect-during-clinicals`). Titles, dates, read times, topic copy, filters and the article are real; four topic results are marked Sample. The three are in the template library as the Resource Hub family
- Resource Card on the Actions and cards page, with the guidance its link lacked: a 16:9 thumbnail, the type tag, a title link covering the card, an optional summary, and the date and N min read
- Content Hub components on the Content components page, each with When to use, Anatomy and Example: Topic Section (heading, description, View all naming the topic for screen readers, three Resource Cards), Table of Contents (In this post), Article Meta (Length, Published) and CTA Band (a full-width, non-dismissible band, dark or soft)
- Newsroom templates, from the design handoff in `docs/handoff/newsroom/` (HANDOFF.md, the gap review and four mockups). Three templates join the template library with built examples: **Newsroom Landing** (`/examples/newsroom`, layouts A and B as variants, since the direction is not chosen yet), **News Listing** (`/examples/news-listing`) and **News Article** (`/examples/news-article`, the KU Leuven release). Copy is from the mockups; the media contact, phone number, file sizes and the extra listing items are obvious samples
- News Card on the Actions and cards page, with the guidance its link lacked: featured (16:9 media, 36px title), standard (140px media, 20px title) and compact (8px org-colored top rule, no media). Without a photo, the media is an org band: the org color with the full organization name in white caps. Organization, type and date on every card; the title link covers the card; the summary is its own field of about 160 characters
- Component tokens for the issuing organization: `--component-news-org-ana` (navy), `--component-news-org-ancc` (blue) and `--component-news-org-foundation` (red, `--color-donation`)
- Newsroom components on the Content components page, each with When to use, Anatomy and Example: Media Contact (a Person Card variant: band, rail and article), Long-form Article Body (18px on 30px, max 720px, dateline, figures with caption and credit, a 960px lead figure), Boilerplate, Share Row (Copy link, LinkedIn, Email, Print; copying is announced), Filter Chips as links (current one navy with `aria-current`) and Newsletter Signup
- `PageHeader` and `NewsSearch` core components: breadcrumb, eyebrow, H1, description, an aside slot for search and a slot below for chips or the share row
- `Quote` takes `variant="pull"` for articles: a Nurses Green top rule and quote mark, 26px navy text
- Statement Hero on the Actions and cards page: a text-only page opener with an optional eyebrow, a large heading, a short intro and up to two buttons, left or centered, and no image. The background is the page, a surface (soft, muted, dark) or one of three playbook gradients that keep white text at AA (Nurses Blue to Navy, Navy and Gray, each to 25% black; Green to Navy is left out because white on Nurses Green fails for body text). On load the text rises from the bottom of the block into its place and fades in, once, over 0.6 seconds on `ease`; the block clips it, so it appears from the bottom edge. It is CSS only (`.ds-entrance`), so the text is visible without JavaScript, and nothing moves with reduced motion or in print. New entrance motion tokens: `--duration-entrance`, `--ease-entrance`, and `--motion-entrance-distance`
- Product Card pattern on the Content components page, after the product teaser in the early Coho redesign: a band in a playbook gradient by product type (certifications yellow to orange, books navy, courses and workshops blue to navy), with an optional product group tag on it, or a taller band with a book cover rising out of it that lifts on hover (not with reduced motion); the title link and a short description; Price from in a muted box and Member price outlined and emphasized in green, as a definition list; an optional sale, struck through with Was and Now for screen readers; and an action by product type: Apply for a certification, which needs an application, and Add to cart for a book, course or workshop, after a format select when there is more than one format. The title link covers the card, and the actions sit above it. Up to four in a row

### Changed

- `/examples` is an index of every example (Content Hub, Newsroom, Campaigns). The generic Content Hub example it showed is removed; the Content Hub previews replace it
- `ProductCard` (with `ProductCardGrid`) and `LoadMore` move from the Content components showcase to `src/components/core`, unchanged on that page. `ProductCard` takes `href`, `applyHref`, `applyLabel` (Renew online for a renewal-only certification) and `headingLevel`. `LoadMore` takes any items and a `renderItem`, and starts over when its items change (a filter or search)
- Content Hub previews now match NursingWorld (dev2): Hub Bar (hub name, Search, Topics), Hub Hero (navy text panel and image in a rounded card), green section headings, three results across beside the filters with related topics under them, Load More aligned to the results, and the Healthy Nurse, Healthy Nation promo as an Image / Text Split
- Added `HubBar`, `HubHero`, `ImageTextSplit` and `hubHeadingClass` to core, documented on Content components
- Added `--component-hub-heading` (Nurses Green) for Content Hub section headings: large text only (3.68:1 on white). OPEN: Brand to confirm how H1s and headings should render
- Example pages (`/examples/…`) render full width without the docs sidebar, with an "All examples" bar, so their sizing matches production; the `/examples` index keeps the docs layout
- `ResourceGrid` fills the row (auto-fit), so three cards span a wide page; card meta reads "date · N min read"
- `LoadMore` takes `align` (`center` default, `start`)
- The Content Hub resource page now follows NursingWorld's resource layout: white header with the breadcrumb, type, green H1, Length and Published, and sharing; a 21:9 hero image across the container; a sticky In this post rail beside the body; green section headings; then You May Also Like (two Product Cards), a Want to learn more? split and the Related Resources band
- `TableOfContents` takes `variant="rail"`: sticky, with the section in view marked (aria-current="location")
- `ArticleBody` takes `tone="hub"` for green H2 and H3 headings (large text only); `ImageTextSplit` takes `inset` for use inside an article column
- `PageHeader` takes `asideAlign`: `end` (default) lines the aside up with the bottom of the description, for a search box; `start` lines it up with the top of the title, for an image, as on the Content Hub and topic pages
- `ArticleBody` styles section headings (H2 at the H3 size, H3 at 20px, with scroll margin for table-of-contents links) and lists (markers, indent) that are its direct children
- `Quote`, `Pagination` and `SearchFilters` move from the Content components showcase to `src/components/core`, unchanged in behavior, so templates can use them. Search Filters is also exported in parts (`FilterPanel`, `FiltersButton`, `ActiveFilters`) for a listing with a left rail, and a group can hide options behind a button (`initialVisible`, `moreLabel`, as in Show earlier years). `Pagination` takes `hrefFor` and `onPageChange`
- `.ds-tag` is normal case: no `uppercase` or `tracking-wide`. A tag reads as written ("Audio/Podcast", "Nurse Practitioner Certifications"), and a long one takes less room. Write tag text in the case it should appear
- Product Card grid: one column per product, up to four, each at least 16rem, set by `--product-columns` (the product count, two at least). It was as many 14rem columns as fit, which left three products narrow beside empty columns on a wide page
- `Modal` with `size="lg"` has 2rem padding in its header, body and footer from the `sm` breakpoint, up from 1.25rem, so a form or a few paragraphs at that width are not cramped. `sm` and `md` keep 1.25rem, as does every size on a phone

### Known issues

- The newsroom components use Tailwind utilities in their markup, like the rest of the kit. The handoff asks for semantic `.ds-*` classes only, for the Optimizely Razor integration; that conversion is not done
- White on Nurses Green (`--color-action-primary`) is 3.68:1, below AA for 14px button labels. The Brand Playbook approves the pairing, so it is unchanged until the brand kit changes
- On the Page Header's muted background, Nurses Blue is 3.94:1, so `.ds-eyebrow` there falls below AA. Breadcrumb links use `--color-link-on-tint` (navy) and pass. The News Article eyebrow is the type only, in primary text: the organization is in the date row, and an org label there read as part of the breadcrumb
- ANCC blue and Foundation red side by side is the Nurses Blue + Nurses Red pairing the playbook marks NO. A date-ordered card grid can place them next to each other (org bands, compact rules). Pending brand review
- Cleaned up from dev2, for the content team to fix on the live hub too: the topic page shows an internal block label as a heading ("Hub Featured Resource Banner - Most Popular - Becoming a Nurse"; here "Most popular"); its Healthy Nurse, Healthy Nation CTA is labelled "Nursing Leadership"; Recommended for you repeats a Workplace card, and You May Also Like lists ACNP-BC twice; read times read "4 min" on some cards and "4 min read" on others; the fourth topic is headed "Career Resources" but named "Nursing Resources" in its URL and topic links; the article body starts at H3 under the H1 (here H2, with H4s as H3)
- The soft CTA Band's primary button is white on Nurses Green (3.68:1), the known primary-button issue

## [v0.6.0] - 2026-11-12

Patterns for the Content Hub: Quote, Stat Highlights, an icon on Card, Search Filters, Pagination and Load More

### Added

- Quote pattern on the Content components page: a static quote or testimonial with a decorative quote mark, the quote text, a name, a role or organization, and an optional photo. It uses `<figure>`, `<blockquote>` and `<figcaption>`. It does not rotate: place two or three side by side in a grid instead
- Stat Highlights pattern on the Content components page: two to four headline numbers with labels on the dark background. Each number counts up once, over about 1.5 seconds, when it scrolls into view. The real value is in the markup for screen readers and without JavaScript, and nothing animates when reduced motion is on. Numbers are entered as text (`70,000+`), and only the digits animate. Use it full width, with up to four numbers of about seven characters. Columns fit the space the band has (at least 14rem each), so a narrower container drops to two per row, then one
- `Card` takes an optional `icon` (a react-icons component, such as `FiUsers`), shown in a tile above the title. It is decorative and hidden from screen readers. The Cards showcase adds a "With an icon" row
- Search Filters pattern on the Content components page: checkbox facets with result counts in collapsible groups (`<details>`, with a `<fieldset>` and `<legend>` per group), one optional level of indented sub-options, removable active-filter chips with Clear all, and a result count announced through `aria-live`. Below the large breakpoint the panel opens from a Filters button (`aria-expanded`, `aria-controls`) that shows how many filters are on. Checkbox rows, chips and buttons are at least 44px tall
- Pagination and Load More patterns on the Content components page. Pagination: a `nav` labelled Pagination with Previous and Next, the first and last page, the pages either side of the current one (`aria-current="page"`) and gap markers; on small screens it shortens to Previous, Page X of Y, Next. Load More: a link to the next page that adds results in place, moves focus to the first new result and announces Showing X of Y through `aria-live`. Every page and button is a real link, and every target is at least 44px

## [v0.5.0] - 2026-10-15

Every component and page now styles through the semantic token layer

### Added

- `npm run lint:tokens` (also run by `npm run lint`). It fails on primitive tokens (`var(--ana-*)`), Tailwind palette classes (`bg-ana-navy` and similar), Tailwind grays, hex colors in JS/JSX and inline styles. Allowed exceptions are listed in `scripts/check-tokens.mjs`
- Semantic tokens: `--color-text-eyebrow` (4.54:1 on white), `--color-text-eyebrow-on-dark` (9.00:1 on navy)
- Component tokens: `--component-promo-brand-eyebrow`, `--component-promo-highlight-eyebrow`, `--component-promo-accent-eyebrow`

### Changed

- 77 Tailwind palette classes, the `var(--ana-*)` uses outside `tokens.css` and 9 Tailwind slate colors now use semantic tokens. Rendered colors are unchanged except:
  - secondary text and `.ds-code` backgrounds move from Tailwind slate to ANA gray (`--color-text-secondary`, `--color-background-muted`)
  - image placeholders use the Brand Playbook gradients, running left to right: green → navy (Media, Content Hub, hero showcase), yellow → orange (second image card) and Nurses Red → 25% black (third image card)
- `ColorSwatch` and `MediaShowcase` no longer use inline styles

### Known issues

- PromoBanner contrast, kept as-is pending brand review: brand variant eyebrow 2.89:1 and white body text 3.68:1 on green; accent variant eyebrow 2.72:1 on red
- White text on the primary button (Nurses Green) is 3.68:1, which fails AA for its 14px label

## [v0.4.2] - 2026-10-15

Brand gradient and color-combination tokens from the Brand Playbook

### Added

- Gradient tokens and `.ds-gradient-*` classes, per the American Nurses Brand Playbook (updated October 12, 2026), Section 4, "Background Gradients" (p. 54):
  - analogous pairs: green → navy, blue → navy, yellow → orange
  - every palette color, including Nurses Red and Nurses Gray, with up to 25% black
  - all run left to right, as the playbook draws them
- Duo tokens and `.ds-duo-*` classes for the 14 recommended pairs in "Color Combinations" (p. 53), plus `--on-ana-*` text colors matching the playbook's chips
- The playbook's "NO" pairs are listed in comments next to each block

### Accessibility

- White on Nurses Green is 3.68:1. AA needs large text, so duos that include green set their text at h4 size (24px). The other on-colors pass at any size: red 5.10, blue 4.54, navy 11.46, gray 12.31, orange 5.41, yellow 8.28

## [v0.4.1] - 2026-10-15

One page wrapper and a clean heading outline on every page

### Changed

- Every documentation page uses `Page` (the Foundations and Docs pattern): one `<h1>` title, then `Section` + `SectionHeading` (`<h2>`) per topic. Previously most pages had no `<h1>`
- Heading outline: every route now reads h1 → h2 → h3 with no skipped levels, including inside showcases. Visual sizes are kept with the `.type-h*` classes
- Home keeps its hero; the principles block is now a `Section`
- Actions & Cards: the first hero example has its own "Hero" section heading
- CONTRIBUTING.md: the "Adding a new documentation page" example uses `Page`, and explains the heading rule

### Fixed

- Home: the "Explore foundations" and "View components" buttons did nothing (they called a navigation prop the route never passed). They are now links

### Removed

- `PageShell`, replaced by `Page`

## [v0.4.0] - 2026-10-15

Side navigation for the design kit, and the layout primitives behind it

### Added

- Design kit sidebar: a desktop rail of grouped page links (from lg up), with `aria-current` on the current page
- `Page`, `Section` and `Stack` layout components, used by the Foundations and Docs pages
- Layout tokens: `--density-space-1` to `-7` (aliases of the `--space-*` scale), `--layout-section-padding-y`, `--layout-sidebar-width`, `--elevation-border`, `--elevation-tint-panel`

### Changed

- Header: the desktop dropdown nav moved to the sidebar. The nav row now has navigation on the left (menu toggle, Docs) and search on the right
- Header logo, Docs button, sidebar and mobile menu use real links (React Router `Link`/`NavLink`) instead of buttons
- Component categories regrouped into nine single-home groups (Navigation, Layout & Structure, Media, Cards & Content Display, Data Display, Forms, Actions, Feedback & Status, Foundations)

### Fixed

- Phone layout: the page is a single column below 1024px instead of sitting in the hidden sidebar's column
- Mobile menu scrolls on its own when taller than the screen, and the page behind it is locked while it's open
- Nurses Week hero: the secondary CTA was white text on a white button

### Removed

- `my_changes.patch`, committed by mistake (it duplicated an earlier commit)

## [v0.3.0] - 2026-10-15

Survey and ARNI assessment patterns from NursingWorld, rebuilt the kit's way

### Added

- `StepProgress`: "Step 2 of 5" text with a native `<progress>` bar (aria-hidden) that respects reduced motion (Forms & Data)
- `LikertScale`: a numbered radio scale with end labels. Rows stack below md and sit in one row of columns from md up. Every point is a 48px target (Forms & Data)
- `ErrorSummary`: a focusable, linked list of form errors (Forms & Data)
- `ConsentStep`: a legal notice with a required "I agree" checkbox, or the message alone (Forms & Data)
- `ReadinessResult`: score card, dimensions with bars, recommendations, scoring label and the withheld state (Content components)
- `HeroChecklist` and `ChecklistPanel`: the "text with a checklist panel" hero variant (Actions & Cards)
- `.ds-data-bar` and `.ds-notice` component classes in `index.css`
- Semantic tokens: `--color-link-on-tint`, `--color-accent-on-dark`, `--color-data-fill`, `--color-data-track`

### Changed

- Search keywords for Forms & Data, Content components and Actions & Cards

## [v0.2.9] - 2026-07-12

Subtle changes to the mobile tokens

## [v0.2.8] - 2026-06-17

Wired up search for the kit

### Changed

- Took the placeholder search icon and added simple search

## [v0.2.7] - 2026-06-17

Wired up documentation in the kit

### Added

- Dedicated page for documentation

### Changed

- Updates to header and the navigation for the new doc page

## [v0.2.6] - 2026-06-17

Hosting on Vercel to provide stakeholders a way to view the kit.

### Added

- File for vercel routing

### Changed

- Adjustments to the kit navigation to display the logo.

## [v0.2.5] - 2026-06-16

New round of components

### Added

- Alerts, Modals, and a Promo Bar added to the core components

## [v0.2.4] - 2026-06-16

Navigation enhancements to starter kit

### Added

- National Nurses Week leveraging current design kit

### Changed

- Grouping navigation

## [v0.2.3] - 2026-06-14

Code cleanup and more documentation updates

### Added

- CONTRIBUTING.md is now available in the repository

### Changed

- Barrel exports to keep code just a little tidier

## [v0.2.2] - 2026-06-14

Adjusting documentation format

### Added

- Adding CHANGELOG.md to repo

### Changed

- Adjusted `Button.jsx` to have an actual disabled attribute

## [v0.2.1] - 2026-06-14

Extracted the routing logic from the initial development file into something much more maintainable.

### Added

- Routing now follows a pattern of file per page + `react-router-dom`
- Adding CHANGELOG.md to repo

### Changed

- Moved all functions out of `DesignSystemHome.jsx` into `src/pages/`. Updated supporting files to enable routing from the navigation

## [v0.2.0] update

Adds first-class image support:

- Media navigation section
- Image Block example
- Image/Text Split example
- Image Card examples
- Image accessibility and cropping guidance
- Content Hub example now references image-enabled featured resource treatment

Images should be implemented with required alt text, controlled aspect ratios, mobile-first cropping rules, and ANA-approved authentic nursing photography.

## [v0.1.9] update

Adds the first reference implementation under **Examples**:

- Redesigned Content Hub example
- Resource Hub template composition
- Search-first page header
- Topic card grid
- Featured resource pattern
- Latest resource cards
- Membership CTA
- Newsletter signup
- Related ANA resources

This example demonstrates how foundations, components, patterns, and templates assemble into a mobile-first ANA web experience.

## [v0.1.8] Documentation shell reorganization

This release separates the design-kit documentation shell from NursingWorld production navigation examples.

- New design-kit header and footer for the public documentation site.
- Navigation now follows: Home, Foundations, Components, Content Components, Actions & Cards, Forms & Data, Navigation Preview, Patterns, Templates, and Platform Guides.
- NursingWorld-style header and footer moved into the Component Library Preview under Navigation Preview.
- Component examples are split onto separate pages by family instead of appearing on a single long homepage.
- The project remains mobile-first and uses only public npm packages.

## [v0.1.7] Design-kit expansion

This release adds enterprise component examples recommended from the expanded component audit matrix:

- Page Header
- Section Intro
- Metadata Group
- Download Card
- Quick Links
- Timeline
- Logo Grid
- Search Result Card
- Related Content
- Content Feed
- Credential Badge
- Membership Status Card
- Event Schedule
- Person / Speaker Card

Each example is mobile-first and includes purpose, when-to-use guidance, anatomy, and a lightweight code-reference label for vendors and designers.
