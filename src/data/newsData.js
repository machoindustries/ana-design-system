/**
 * newsData.js
 *
 * Sample content for the newsroom templates (Newsroom Landing, News Listing,
 * News Article), taken from the approved mockups in docs/handoff/newsroom/.
 * Headlines, summaries and the KU Leuven release are real copy; the media
 * contact, phone number, file sizes and the extra listing items are obvious
 * samples, since the real values are not known yet.
 *
 * In Optimizely each article is a News Article page; the summary is its own
 * field (about 160 characters), never the first paragraph of the body. The
 * media contact is one shared item, not typed per release.
 */

// One entry per issuing organization. The classes are written out in full so
// Tailwind can find them; the colors are component tokens in tokens.css.
export const orgs = {
  ana: {
    name: 'American Nurses Association',
    short: 'ANA',
    bg: 'bg-[var(--component-news-org-ana)]',
    text: 'text-[var(--component-news-org-ana)]',
  },
  ancc: {
    name: 'American Nurses Credentialing Center',
    short: 'ANCC',
    bg: 'bg-[var(--component-news-org-ancc)]',
    text: 'text-[var(--component-news-org-ancc)]',
  },
  foundation: {
    name: 'American Nurses Foundation',
    short: 'Foundation',
    bg: 'bg-[var(--component-news-org-foundation)]',
    text: 'text-[var(--component-news-org-foundation)]',
  },
}

export const newsroomPaths = {
  landing: '/examples/newsroom',
  listing: '/examples/news-listing',
  article: '/examples/news-article',
}

// Newest first. `image` with no `src` shows a labelled placeholder in the
// examples; an item with no `image` shows the org band.
export const newsItems = [
  {
    id: 'foundation-text-to-give',
    org: 'foundation',
    type: 'News release',
    date: '2026-12-04',
    title: "American Nurses Foundation's campaign raises nearly three-quarters of a million dollars at the 2026 Magnet & Pathway Conference",
    summary: 'A Text-to-Give campaign launched at The Power of Nurses® Celebration Dinner beat its goal by 15% over the three-day conference in Chicago.',
    image: { alt: 'Lead story photo' },
  },
  {
    id: 'ana-federal-workers-comp',
    org: 'ana',
    type: 'News release',
    date: '2026-12-01',
    title: "American Nurses Association applauds passage of federal workers' compensation bill",
    summary: 'The bill lets nurse practitioners and physician assistants certify workplace injuries for injured federal workers.',
  },
  {
    id: 'ancc-360000-certified',
    org: 'ancc',
    type: 'News release',
    date: '2026-11-19',
    title: 'American Nurses Credentialing Center celebrates more than 360,000 certified nurses',
    summary: 'A milestone for specialty and advanced practice certification across the profession.',
  },
  {
    id: 'ana-lawani-statement',
    org: 'ana',
    type: 'Joint statement',
    date: '2026-11-16',
    title: 'Joint statement on the detainment of Dr. Ann Lawani',
    summary: 'ANA and AACN call for the release of a University of San Francisco nurse educator held in federal immigration detention.',
  },
  {
    id: 'ana-power-of-nurses-award',
    org: 'ana',
    type: 'News release',
    date: '2026-11-10',
    title: 'The Power of Nurses® Storytelling Campaign named a 2026 Healthcare Marketing Impact Awards winner',
    summary: "Ad Age and Modern Healthcare recognized ANA's storytelling campaign.",
    image: { alt: 'Story photo' },
  },
  {
    id: 'ancc-ku-leuven-chair',
    org: 'ancc',
    type: 'News release',
    date: '2026-11-06',
    title: 'KU Leuven inaugurates ANCC International Endowed Chair for Organizational Excellence in Healthcare',
    summary: 'A four-year chair funds research on what makes healthcare organizations strong places to work.',
    image: { alt: 'Story photo' },
    href: newsroomPaths.article,
  },
  // Sample items below fill the listing so filters and pagination have
  // something to work on. They are placeholders, not real releases.
  { id: 'sample-1', org: 'ana', type: 'Statement', date: '2026-10-22', title: 'Sample statement: ANA responds to proposed staffing rule', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
  { id: 'sample-2', org: 'foundation', type: 'News release', date: '2026-10-08', title: 'Sample release: Foundation opens 2027 nursing research grants', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
  { id: 'sample-3', org: 'ancc', type: 'News release', date: '2026-09-15', title: 'Sample release: New Magnet® designated organizations announced', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
  { id: 'sample-4', org: 'ana', type: 'News release', date: '2025-12-02', title: 'Sample release: ANA names 2026 policy priorities', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
  { id: 'sample-5', org: 'ancc', type: 'Statement', date: '2025-08-19', title: 'Sample statement: ANCC on certification exam access', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
  { id: 'sample-6', org: 'foundation', type: 'Joint statement', date: '2025-05-06', title: 'Sample joint statement: Supporting nurses after natural disasters', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
  { id: 'sample-7', org: 'ana', type: 'News release', date: '2024-11-12', title: 'Sample release: ANA Membership Assembly elects new officers', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
  { id: 'sample-8', org: 'ancc', type: 'News release', date: '2023-06-01', title: 'Sample release: Pathway to Excellence® program update', summary: 'Sample summary. Replace with the release summary field from the CMS.' },
]

// "November 6, 2026": no ordinals, comma before the year (gap review).
export function formatNewsDate(iso, style = 'long') {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: style, day: 'numeric', year: 'numeric' })
}

export const mediaContact = {
  name: 'Jordan Sample',
  title: 'Senior Manager, Communications',
  email: 'newsroom@ana.org',
  phone: '(555) 010-0100',
  phoneHref: '+15550100100',
}

export const mediaDownloads = [
  { title: 'Press kit', type: 'PDF', size: '2.4 MB', description: 'Leadership bios, fact sheet and boilerplate for all three organizations.', action: 'Download press kit' },
  { title: 'Logos and brand guide', type: 'ZIP', size: '18 MB', description: 'Approved logos for ANA, ANCC and the Foundation, with usage rules.', action: 'Download logos' },
  { title: 'Leadership bios', type: 'PDF', size: '640 KB', description: 'Biographies and headshots of enterprise leadership.', action: 'Download bios' },
]

export const browseLinks = [
  { label: 'ANA', href: `${newsroomPaths.listing}?org=ana` },
  { label: 'ANCC', href: `${newsroomPaths.listing}?org=ancc` },
  { label: 'American Nurses Foundation', href: `${newsroomPaths.listing}?org=foundation` },
  { label: 'Statements', href: `${newsroomPaths.listing}?type=statement` },
  { label: 'Policy & advocacy', href: `${newsroomPaths.listing}?topic=policy` },
]

// The KU Leuven release, as the body's rich text would come from the CMS.
export const kuLeuvenArticle = {
  type: 'News release',
  org: 'ancc',
  date: '2026-11-06',
  title: 'KU Leuven inaugurates ANCC International Endowed Chair for Organizational Excellence in Healthcare',
  standfirst: 'New academic chair will fund long-term research into how healthcare work environments affect nurses, organizations and patient outcomes.',
  dateline: 'LEUVEN, Belgium —',
  leadImage: {
    alt: 'ANCC and KU Leuven leaders sign the chair agreement at KU Leuven',
    caption: 'Signing the chair agreement at KU Leuven.',
    credit: 'KU Leuven',
  },
  quote: {
    text: 'Nursing excellence is built through the conditions that help nurses and organizations thrive.',
    name: 'Brad Goettl, DNP, DHA, RN, FAAN, FACHE',
    role: 'Chief Nursing Officer, American Nurses Enterprise',
  },
  inlineImage: {
    alt: 'Rebecca Graystone, Raf Van Gestel and Walter Sermeus at the inauguration',
    caption: 'From left: Rebecca Graystone, PhD, MBA, MS, RN, Senior Vice President, Accreditation and Organizational Credentialing; Prof. Dr. Raf Van Gestel; Em. Prof. Dr. Walter Sermeus.',
    credit: 'KU Leuven',
  },
  boilerplates: [
    {
      heading: 'About the American Nurses Credentialing Center',
      body: "The American Nurses Credentialing Center partners with the world's largest group of healthcare professionals to uphold the highest standards of nursing excellence. Through individual certifications and organizational accreditation programs, it equips nurses to achieve safer, patient-centric outcomes nationally and internationally.",
    },
    {
      heading: 'About KU Leuven',
      body: 'Sample boilerplate. The KU Leuven "About" paragraph comes from its press office and is not in the mockup.',
    },
  ],
}
