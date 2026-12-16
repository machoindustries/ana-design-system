# ANA News Templates: Design System Gap Review

Dec 8, 2026 · @Michael

## Summary

None of the three news templates on nursingworld.org (landing, listing, article) uses the design system yet, and each has visible defects that a rebuild would remove. The design system already covers most of what a newsroom needs. It is missing a newsroom landing template, written guidance for the News Card, and a media contact component.

Pages reviewed on 8 December 2026 at desktop width: [News landing](https://www.nursingworld.org/news/), [All News listing](https://www.nursingworld.org/news/news-releases/), and a recent [ANCC release](https://www.nursingworld.org/news/news-releases/2026-news-releases/ku-leuven-inaugurates-ancc-international-endowed-chair-for-organizational-excellence-in-healthcare/), compared against the [content components](https://ana-design-system.vercel.app/content-components), [cards](https://ana-design-system.vercel.app/action-card-components), [foundations](https://ana-design-system.vercel.app/foundations), [patterns](https://ana-design-system.vercel.app/patterns) and [templates](https://ana-design-system.vercel.app/templates).

**Fix now, before any redesign**

- The three cards on the news landing page clip their own buttons. Each button is 74px tall inside a card with `overflow: hidden`, so all that shows is a blank white bar, and the labels ("View all ANA news releases" and the rest) are cut off.
- An empty billboard ad slot, about 250px tall, sits above the H1 on /news/ and pushes the title down.
- Article and card images are served at original size: 8000×4500 and 3710×2054 files go into cards about 335px wide.
- Rich text keeps fonts pasted in from Word and Outlook. On the listing page, Aptos and Arial render next to Source Sans, and the article subhead is in Arial italic.

**Redesign priorities**

1. Put news on the news landing page: a lead story and the latest releases, instead of three photo tiles that link somewhere else.
2. Rebuild the listing from News Card, Search Filters and Pagination, and split the single "Subject" dropdown into separate Organization, Type and Year filters.
3. Rebuild the article on the existing News Article pattern: body text of 16px or more at a readable width, a proper standfirst, then a media contact and related news at the end.

## What the design system already provides

Most of the building blocks for a newsroom already exist. The library lists a News Article template and a News Article pattern (article header, metadata, rich text, media contact, related content), but no newsroom landing template.

| Component | Role in news | Status |
| --- | --- | --- |
| Page Header | Landing and listing title; article header with breadcrumbs, eyebrow, title, description, metadata | Ready; "news pages" named in its guidance |
| Metadata Group | Date, issuing organization and content type on articles and cards | Ready |
| News Card | Listing and feed items: date, category, title, summary, link | Shown on the Cards page; its "View guidance" link goes to `#`, so it has no spec |
| Search Filters | Organization, type, year and topic facets on the listing | Ready; news named in its guidance |
| Pagination | Listing pages, each with its own URL | Ready; news named in its guidance |
| Section Intro | Section heads on the landing page, with an optional CTA | Ready |
| Content Feed | Per-organization or statements feeds on the landing page | Ready |
| Related Content | "More news" at the end of an article | Ready |
| Quote | A spokesperson's key quote, set apart from body text | Ready; guidance targets landing and campaign pages |
| Speaker / Person Card | Media contacts and spokespeople | Ready; articles named in its guidance |
| Download Card | Press kit, logos, PDF statements | Ready |
| Stat Highlights | Optional "ANA by the numbers" band on the landing page | Ready |

Foundations set body text at 16px minimum and H1 at 56px on desktop, both in Source Sans Pro.

## News landing page

The [news landing page](https://www.nursingworld.org/news/) has no news on it: no headlines, no dates, and no stories. To read anything, a visitor has to click through twice.

**Current page, top to bottom:** empty ad billboard · H1 "News" with a paragraph about the Enterprise · a "Latest News" heading with an All News button and three stock-photo tiles (ANA News, ANCC News, Foundation News) · a full-width media inquiry form · footer.

| Issue | Effect | Direction |
| --- | --- | --- |
| No stories on the page | The newsroom looks dormant, and journalists and members land on a dead end | Lead story plus the latest releases, pulled from the listing |
| "Latest News" section holds three category tiles, no news | The heading promises something the section doesn't deliver | Replace the tiles with real items; turn organizations into filter links |
| Tile buttons clipped by `overflow: hidden` | Each CTA shows as an empty white bar, so the tiles have no visible action | Fix now; the redesign removes the tiles altogether |
| Empty \~250px ad slot above the H1 | The first screen is a gray box | Hide the slot when no ad is served, or keep ads off this page |
| Three names: tab "Nursing Media", H1 "News", listing "American Nurses Enterprise Newsroom" | Inconsistent labels and weak titles for search and sharing | Pick one name (for example "Newsroom") and use it across all three |
| Media form inputs span \~1360px | Hard to scan, and it fills the page with an empty form | Lead with a media contact card (name, email, phone) and link to or narrow the form |

**Proposed composition**

1. Page Header: breadcrumb, eyebrow "Newsroom", H1, a one-line description. Nothing sits above it.
2. Lead story: one large News Card (image, organization, type, date, title, summary), with the next three stories as compact cards beside it.
3. Filter shortcuts: chips for ANA, ANCC, Foundation and Statements that link to filtered listing URLs. These replace the photo tiles.
4. Latest releases: Section Intro with an "All news" CTA, then six News Cards.
5. Optional Content Feed for statements and position responses, which journalists look for separately.
6. Media resources band: Speaker / Person Card for each media contact, Download Cards for the press kit, logos and fact sheet, and a link to the inquiry form.
7. Bottom container zone for campaign content.

This page has no template in the design system, so the composition above would be the first draft of a Newsroom Landing template.

## News listing (All News)

The [listing](https://www.nursingworld.org/news/news-releases/) holds 489 items, but readers can't narrow it in useful ways and can't tell from a card who issued an item or what kind of item it is.

**Current page:** Subject, Results per page and Sort dropdowns · "489 results" · a three-column grid of cards (image, H3 title, date such as "Nov 6th 2026", excerpt) · "Previous 1 of 41 Next".

| Issue | Effect | Direction |
| --- | --- | --- |
| No H1 or H2; the page heading starts at 13 card-level H3s | No visible title; the heading outline is broken for screen readers and search | Page Header with H1 |
| One single-select "Subject" mixes years (2018–2026), organizations, types and "COVID" | Can't combine filters, for example "ANCC statements in 2025" | Search Filters with separate Organization, Type, Year and Topic groups, active chips, and an announced count |
| Cards carry no organization or type label | "Statement" and "news release" look the same; ANA, ANCC and Foundation are told apart only by logos | Metadata Group on each card: organization · type · date |
| Most cards use an organization logo as the image; the AACN logo is cropped at the card edge | Repetitive grid; logos read as broken thumbnails | Optional image; without one, a brand color band by organization (the same idea as Product Card's band) |
| Inline fonts in excerpts (6 styled spans: Aptos, Arial) | Rows visibly mix typefaces | Strip pasted styles on save and on render |
| Excerpts range from 82 to 449 characters | Ragged row heights | A summary field limited to about 160 characters, or clamp to 3 lines |
| Images served at full size (8000×4500, 3710×2054) | Slow page, heavy on mobile | Resize and crop to the card ratio on the server |
| Pagination shows only "1 of 41" with Previous and Next | No way to jump; doesn't match the design system spec (page links, gap markers, `aria-current`, labelled landmark) | Design system Pagination |
| Sort offers "Author A–Z" and "Author Z–A" | Releases have no visible author, so these options do nothing useful | Newest first, oldest first |
| Dates read "Nov 6th 2026" | Ordinal and missing comma; reads informal | "November 6, 2026" |

**Proposed composition**

1. Page Header with H1 (for example "News releases and statements") and an optional search box within news.
2. Search Filters in a left rail (a Filters button on small screens), with the result count announced.
3. News Card results: either a 3-column grid, or a list with a small image on the right, which scans faster for date-driven browsing.
4. Pagination per the design system spec, with every page at its own URL.

## News article

The [article template](https://www.nursingworld.org/news/news-releases/2026-news-releases/ku-leuven-inaugurates-ancc-international-endowed-chair-for-organizational-excellence-in-healthcare/) is a plain rich-text page. Body text is set below the design system's minimum across a very long line, and the page ends straight into the footer, with no media contact and nothing to read next.

**Current page:** breadcrumb, with the full title repeated as the last crumb · H1 at 45px · subhead coded as an H3 in pasted Arial italic · date · lead image · body text at 15px with 22px line height across 867px · inline photo with a small italic caption · quotes as ordinary paragraphs · "About" boilerplates as bold paragraphs · footer.

| Issue | Design system says | Direction |
| --- | --- | --- |
| Body text 15px across 867px, about 130 characters a line | 16px minimum | 18px body with a measure of about 70 characters (roughly 700px) |
| H1 at 45px | 56px on desktop | Page Header title style |
| Subhead is an H3 straight after the H1, in Arial italic | Page Header has a description slot | Move the standfirst into the description, not a heading |
| No organization or type shown | Metadata Group | Eyebrow with the type ("News release", "Statement"); metadata with organization and date |
| Lead and inline photos have empty alt text | Accessibility foundations | Alt text that names the people and the event; the caption stays as well |
| Spokesperson quotes look like body copy | Quote component | Set the lead quote apart; keep the rest inline |
| No media contact (another 2026 release types it as plain text) | News Article pattern includes a media contact | A media contact block, from a shared CMS item rather than typed per release |
| No related news, share links or route back to the newsroom | Related Content | Three related News Cards plus a "Back to newsroom" link |
| Lead image delivered at 3710×2054 | (performance) | Responsive image sizes |

**Proposed composition**

1. Page Header: breadcrumb (trail ends at the parent section), eyebrow with the type, H1, description with the standfirst, and Metadata Group (date, organization).
2. Lead image with caption and credit, at responsive sizes.
3. Body at about 70 characters a line: dateline, rich text, Quote for the key statement, and inline figures with captions.
4. Boilerplate: "About" paragraphs in a consistent smaller style below a divider.
5. Media contact: name, email, phone (a Speaker / Person Card variant).
6. Share row: copy link, LinkedIn, email.
7. Related Content: three News Cards from the same organization or topic.
8. Bottom container zone.

## Design system gaps and next steps

Four additions to the design system would cover everything above. The rest is build work on existing components.

| Addition | What it needs |
| --- | --- |
| News Card guidance | Anatomy (organization, type, date, title, summary, optional image, brand band when there's no image), featured and compact sizes, summary length |
| Newsroom Landing template | The composition in the landing section, added to the template library next to News Article |
| Media Contact | A Speaker / Person Card variant with email and phone, fed from a shared CMS item |
| Long-form body rules | Measure, body size, figure and caption style, dateline, boilerplate style, pull-quote use inside articles |

One platform rule supports all of these: rich text should drop pasted `font-family` and `font-size` styles, through the TinyMCE paste and valid-styles settings in Optimizely, and existing items need a one-time cleanup.

**Next steps**

- [ ] Hotfix the clipped tile buttons and the empty ad slot on /news/
- [ ] Turn on server-side image resizing for news images
- [ ] Configure TinyMCE to strip pasted inline fonts, and clean up existing items
- [ ] Write News Card, Media Contact and long-form body specs in the design system
- [ ] Mock up the newsroom landing page and article on the design system for review
- [ ] Build them as Optimizely page types, following the design system roadmap

Not covered here: mobile layouts, ANCC- and Foundation-only listings, and older releases.
