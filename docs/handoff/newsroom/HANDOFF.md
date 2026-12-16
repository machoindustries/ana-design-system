# Newsroom templates: design handoff

Redesign of the nursingworld.org news templates (landing, listing, article) on the ANA Digital Design System. This folder holds the approved-for-build mockups and the analysis behind them.

## What's in this folder

| Path | What it is |
| --- | --- |
| `review/gap-review.md` | Audit of the live news pages against the design system (Dec 2026): defects, component mapping, proposed compositions |
| `mockups/LandingA.dc.html` | Newsroom landing, direction A: large lead story, card grid, dark media resources band |
| `mockups/LandingB.dc.html` | Newsroom landing, direction B: dated news list with a right rail (media contact, downloads, email signup) |
| `mockups/Listing.dc.html` | All news listing: search, faceted filters, active chips, sort, news card grid, pagination |
| `mockups/Article.dc.html` | News article (KU Leuven release): page header, lead figure, long-form body, pull quote, boilerplate, media contact, related news |

The mockups are Claude Design canvas files. They render only inside the canvas runtime (`support.js`), so read them as markup: the structure, copy, spacing and color values are what matter. They use the design system's token values as literal hex (see "Token mapping" below). Rebuild them with real components and `var(--token)` references; do not copy the inline styles.

**Open decision:** Landing A vs B is not chosen. Build the shared pieces first; build the landing as a template with both layouts as variants, or wait for the decision.

## Build target

In `machoindustries/ana-design-system`:

1. New and updated components (below), each with a page entry on the reference site following the existing "When to use / Anatomy / Example" pattern.
2. Three templates, added to the template library next to the existing News Article entry: **Newsroom Landing** (new), **News Listing** (new), **News Article** (exists in the template table; give it a built example).
3. Example pages under `/examples` (like Nurses Week 2026) showing each template with the real content from the mockups.

Constraints from the integration plan: Razor will consume semantic `.ds-*` classes only (no Tailwind utilities in output markup); CSS ships as the versioned package; blocks must work on any page (scoped CSS).

## Component map

### Existing components to reuse

| Component | Used in | Notes |
| --- | --- | --- |
| Page Header | All four | Breadcrumb, eyebrow, H1 (56px desktop), description, metadata slot. Article uses the description for the standfirst. |
| Metadata Group | Cards, article header | Organization · type · date. Organization label colored by org (see News Card). |
| Section Intro | Landing | Eyebrow + H2 + optional CTA ("All news and statements"). |
| Search Filters | Listing | Groups: Organization, Type, Year (top 3 + "Show earlier years"). Counts per option. Active chips + Clear all. Result count in a live region. |
| Pagination | Listing | Page links with real URLs, `aria-current`, gap marker, Previous inactive on page 1. |
| Quote | Article | One pull quote per release, top rule in Nurses Green. Remaining quotes stay inline in body copy. |
| Speaker / Person Card | Landing, article | Base for Media Contact (below). |
| Download Card | Landing A | Press kit, logos and brand guide. Landing B uses a compact list variant. |
| Related Content | Article | Heading + three News Cards (compact) + "More [org] news" link. |

### New or to be specified

| Component | Spec |
| --- | --- |
| **News Card** | Exists on the Cards page but its guidance link is `#`. Define: sizes **featured** (16:9 image, 36px title, summary), **standard** (140px media, 20px title, summary), **compact** (8px org-colored top rule, no image, no summary). Media is a photo, or, when there is none, an **org band**: solid org color with the full org name in white caps. Title link covers the card. Summary is a separate CMS field, max ~160 characters (never the first paragraph of the body). |
| **Org color mapping** | ANA = `--ana-navy-500`, ANCC = `--ana-blue-500`, American Nurses Foundation = `--ana-red-500` (matches `--color-donation`). Used for the org band, the compact top rule and the org label in Metadata Group. Propose as component tokens, e.g. `--component-news-org-ana`. |
| **Media Contact** | Person Card variant: optional round photo, eyebrow "Media contact", name, title, email and phone links, optional CTA ("Send a media inquiry" or "Back to newsroom"). Fed from one shared CMS item, not typed per release. |
| **Long-form article body** | Body 18px / 30px, max width 720px (~70 characters). Paragraph gap 20px. Dateline in bold caps at the start of the first paragraph. Figures: rounded 8px, caption 14px secondary text below, with credit. Lead figure may go wider (960px). |
| **Boilerplate block** | "About [organization]" sections below a 1px divider: heading 16px uppercase secondary, body 16px. |
| **Share row** | Copy link (button), LinkedIn, Email, Print. Pill buttons, 44px min height. |
| **Filter chips (link variant)** | Landing "Browse" chips and Landing B's filter row: pills linking to pre-filtered listing URLs; current one filled navy with `aria-current`. |
| **Newsletter signup** (Landing B only) | Dark navy panel, label + email field + Subscribe. Only if B is chosen. |

## Token mapping for the mockup hex values

| Hex in mockups | Token |
| --- | --- |
| `#009685` | `--ana-green-500` / `--color-action-primary` |
| `#193E4B` | `--ana-navy-500` / `--color-text-brand`, `--color-background-dark` |
| `#0480A4` | `--ana-blue-500` / `--color-link-default`, eyebrow |
| `#CB3727` | `--ana-red-500` / `--color-donation` (Foundation only) |
| `#2F3638` | `--ana-gray-900` / `--color-text-primary` |
| `#5D6264` | `--ana-gray-700` / `--color-text-secondary` |
| `#DADBDB` | `--ana-gray-200` / `--color-border-default` |
| `#EEEFEF` | `--ana-gray-100` / `--component-page-header-background` |
| `#F7F7F7` | `--ana-gray-50` / `--color-background-soft` |
| `#CDE6ED` | `--ana-blue-100` |
| `#D1D8DB` | `--ana-navy-100` |
| `#F5D7D4` | `--ana-red-100` |

Shadows, radii and type sizes in the mockups match the existing scale (`--radius-md` cards, `--radius-button` buttons, `--radius-full` pills, `--type-h1/h2/h3`).

## Template compositions

**Newsroom Landing** (A): Page Header with news search and Browse chips → lead row (featured card + two compact) → Section Intro "More news" + three standard cards → Media resources band (Media Contact + two Download Cards + inquiry CTA) → bottom container zone.
**Newsroom Landing** (B): Page Header with filter chips → two columns: dated list (first item featured with image, others text-first with optional 160×107 thumbnail) and rail (Media Contact, downloads list, email signup) → bottom container zone.
**News Listing**: Page Header with search → filter rail (left, collapses to a Filters button on small screens) + results (count, sort, active chips, card grid, pagination).
**News Article**: Page Header (type eyebrow, H1, standfirst, date + org, share row) → lead figure → long-form body with Quote and inline figures → boilerplate → Media Contact → Related Content → bottom container zone.

## Known issues to resolve while building

- **Contrast:** white text on `--ana-green-500` is about 3.6:1, below WCAG AA's 4.5:1 for 14px button labels. Decide on a fix (darker green shade for button backgrounds, or navy) before shipping new primary buttons.
- **Placeholders:** `[Contact name]`, `[Title]`, `[Phone]`, file sizes and filter counts `[n]` are unknown. Use obvious sample values in examples.
- **Not designed yet:** phone layouts (the mockups use wrapping flex, but nothing was checked at phone width), empty and no-results states, the statement variant of the article (likely the same template with type = Statement and no lead image).

## Live pages these replace

- https://www.nursingworld.org/news/
- https://www.nursingworld.org/news/news-releases/
- https://www.nursingworld.org/news/news-releases/2026-news-releases/ku-leuven-inaugurates-ancc-international-endowed-chair-for-organizational-excellence-in-healthcare/
